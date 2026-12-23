<script lang="ts">
    import { onMount } from "svelte";

    const { data } = $props();

    type Tab = "help" | "ban-keywords" | "messages" | "entrance";
    let activeTab = $state<Tab>("help");

    const tabs: { id: Tab; label: string }[] = [
        { id: "help", label: "도움말 관리" },
        { id: "ban-keywords", label: "밴 키워드 관리" },
        { id: "messages", label: "메시지 로그" },
        { id: "entrance", label: "입출입 기록" },
    ];

    let HelpList = $state<BotHelpItem[]>(data.list);
    let chatMessageLogs = $state<ChatMessageLogItem[]>(data.chatMessageLogs);

    async function saveText(helpItem: BotHelpItem) {
        helpItem.isSaving = true;
        const res = await fetch("/api/admin/set-help", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ id: helpItem.id, content: helpItem.content }),
        });

        if (res.ok) {
            helpItem.message = "저장 완료";
            helpItem.messageType = "success";
        } else {
            helpItem.message = "저장 실패";
            helpItem.messageType = "error";
        }
        helpItem.isSaving = false;
    }

    let banKeywords = $state<string[]>([]);
    let newKeyword = $state("");
    let banLoading = $state(true);
    let banSaving = $state(false);
    let banMessage = $state("");
    let banMessageType = $state<"success" | "error">("success");

    onMount(loadBanKeywords);

    async function loadBanKeywords() {
        banLoading = true;
        const res = await fetch("/api/admin/ban-keywords");
        const result = await res.json();
        if (result.success) banKeywords = result.list;
        banLoading = false;
    }

    async function saveBanKeywords(list: string[]) {
        banSaving = true;
        banMessage = "";
        const res = await fetch("/api/admin/ban-keywords", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ list }),
        });
        const result = await res.json();
        if (result.success) {
            banKeywords = list;
            banMessage = "저장 완료";
            banMessageType = "success";
        } else {
            banMessage = result.message ?? "저장 실패";
            banMessageType = "error";
        }
        banSaving = false;
    }

    function addKeyword() {
        const keyword = newKeyword.trim();
        if (!keyword || banKeywords.includes(keyword)) return;
        saveBanKeywords([...banKeywords, keyword]);
        newKeyword = "";
    }

    function removeKeyword(keyword: string) {
        saveBanKeywords(banKeywords.filter((v) => v !== keyword));
    }

    type EntranceLogItem = {
        id: number;
        room: number;
        nickname: string | null;
        eventType: "join" | "leave";
        occurredAt: string;
    };

    type EntranceSummary = { date: string; join: number; leave: number; net: number };
    type EntranceTrendPoint = { date: string; join: number; leave: number };

    let entranceLogs = $state<EntranceLogItem[]>([]);
    let entranceSummary = $state<EntranceSummary | null>(null);
    let entranceTrend = $state<EntranceTrendPoint[]>([]);
    let entranceLoaded = $state(false);
    let entranceLoading = $state(false);

    let filterRoom = $state("");
    let filterEventType = $state("");
    let filterSearch = $state("");
    let entrancePage = $state(1);
    const entranceLimit = 30;

    $effect(() => {
        if (activeTab === "entrance" && !entranceLoaded) {
            entranceLoaded = true;
            loadEntranceSummary();
            loadEntranceTrend();
            loadEntranceLogs();
        }
    });

    async function loadEntranceSummary() {
        const res = await fetch("/api/admin/entrance-summary");
        const result = await res.json();
        if (result.success) entranceSummary = result;
    }

    async function loadEntranceTrend() {
        const res = await fetch("/api/admin/entrance-trend?days=14");
        const result = await res.json();
        if (result.success) entranceTrend = result.trend;
    }

    async function loadEntranceLogs() {
        entranceLoading = true;
        const params = new URLSearchParams();
        if (filterRoom) params.set("room", filterRoom);
        if (filterEventType) params.set("eventType", filterEventType);
        if (filterSearch) params.set("search", filterSearch);
        params.set("page", String(entrancePage));
        params.set("limit", String(entranceLimit));

        const res = await fetch(`/api/admin/entrance-logs?${params.toString()}`);
        const result = await res.json();
        if (result.success) entranceLogs = result.logs;
        entranceLoading = false;
    }

    function applyEntranceFilters() {
        entrancePage = 1;
        loadEntranceLogs();
    }

    function changeEntrancePage(diff: number) {
        entrancePage = Math.max(1, entrancePage + diff);
        loadEntranceLogs();
    }

    const trendMax = $derived(Math.max(1, ...entranceTrend.flatMap((d) => [d.join, d.leave])));
</script>

<div class="page">
    <h1 class="page-title">봇 관리</h1>

    <div class="tab-bar">
        {#each tabs as tab}
            <button class="tab-button" class:active={activeTab === tab.id} onclick={() => (activeTab = tab.id)}>
                {tab.label}
            </button>
        {/each}
    </div>

    {#if activeTab === "help"}
        <div class="card-row">
            {#each HelpList as help}
            <section class="info-card">
                <div class="info-box">
                    <h2>{help.title}</h2>
                    <span class="meta">마지막 업데이트 : {help.updatedAt}</span>
                </div>
                <textarea bind:value={help.content} placeholder={"텍스트를 입력하세요.."}></textarea>

                <div class="card-footer">
                    <button
                        onclick={() => {
                            saveText(help);
                        }}
                        disabled={help.isSaving}
                    >
                        {help.isSaving ? "저장 중..." : "저장하기"}
                    </button>

                    {#if help.message}
                        <span class="message" class:error={help.messageType === "error"}>{help.message}</span>
                    {/if}
                </div>
            </section>
            {/each}
        </div>
    {/if}

    {#if activeTab === "ban-keywords"}
        <section class="info-card">
            <div class="info-box">
                <h2>밴 키워드 관리</h2>
                <span class="meta">현재 {banKeywords.length}개</span>
            </div>

            {#if banLoading}
                <p class="empty">불러오는 중...</p>
            {:else}
                <div class="keyword-list">
                    {#if banKeywords.length === 0}
                        <p class="empty">등록된 키워드가 없습니다.</p>
                    {:else}
                        {#each banKeywords as keyword}
                            <span class="keyword-chip">
                                {keyword}
                                <button
                                    class="chip-remove"
                                    onclick={() => removeKeyword(keyword)}
                                    disabled={banSaving}
                                    aria-label="삭제"
                                >
                                    ×
                                </button>
                            </span>
                        {/each}
                    {/if}
                </div>

                <div class="keyword-input-row">
                    <input
                        type="text"
                        placeholder="추가할 키워드를 입력하세요"
                        bind:value={newKeyword}
                        onkeydown={(e) => e.key === "Enter" && addKeyword()}
                        disabled={banSaving}
                    />
                    <button onclick={addKeyword} disabled={banSaving || !newKeyword.trim()}>추가</button>
                </div>

                {#if banMessage}
                    <span class="message" class:error={banMessageType === "error"}>{banMessage}</span>
                {/if}
            {/if}
        </section>
    {/if}

    {#if activeTab === "messages"}
        <section class="info-card deleted-card">
            <div class="info-box">
                <h2>삭제/수정된 메시지</h2>
                <span class="meta">최근 {chatMessageLogs.length}건</span>
            </div>

            {#if chatMessageLogs.length === 0}
                <p class="empty">기록이 없습니다.</p>
            {:else}
                <div class="deleted-table">
                    <div class="deleted-row deleted-head">
                        <span>방</span>
                        <span>닉네임</span>
                        <span>유형</span>
                        <span>이전 내용</span>
                        <span>변경된 내용</span>
                        <span>시각</span>
                    </div>
                    {#each chatMessageLogs as log}
                        <div class="deleted-row">
                            <span>정보방 {log.room}</span>
                            <span>{log.nickname ?? "-"}</span>
                            <span class="badge" class:deleted={log.eventType === "deleted"}>
                                {log.eventType === "deleted" ? "삭제됨" : "수정됨"}
                            </span>
                            <span class="content">{log.previousContent ?? "-"}</span>
                            <span class="content">{log.eventType === "modified" ? log.newContent ?? "-" : "-"}</span>
                            <span>{log.occurredAt}</span>
                        </div>
                    {/each}
                </div>
            {/if}
        </section>
    {/if}

    {#if activeTab === "entrance"}
        {#if entranceSummary}
            <div class="stat-grid">
                <div class="stat-card">
                    <p class="sub-title">오늘 입장</p>
                    <p class="value">{entranceSummary.join}<span class="unit">명</span></p>
                </div>
                <div class="stat-card">
                    <p class="sub-title">오늘 퇴장</p>
                    <p class="value">{entranceSummary.leave}<span class="unit">명</span></p>
                </div>
                <div class="stat-card">
                    <p class="sub-title">오늘 순증감</p>
                    <p class="value" class:negative={entranceSummary.net < 0}>
                        {entranceSummary.net > 0 ? "+" : ""}{entranceSummary.net}<span class="unit">명</span>
                    </p>
                </div>
            </div>
        {/if}

        <section>
            <h2>최근 14일 추이</h2>
            {#if entranceTrend.length === 0}
                <p class="empty">데이터가 없습니다.</p>
            {:else}
                <div class="trend-chart">
                    {#each entranceTrend as point}
                        <div class="trend-col">
                            <div class="trend-bars">
                                <div class="trend-bar join" style="height: {(point.join / trendMax) * 100}%" title="입장 {point.join}명"></div>
                                <div class="trend-bar leave" style="height: {(point.leave / trendMax) * 100}%" title="퇴장 {point.leave}명"></div>
                            </div>
                            <span class="trend-label">{point.date.slice(5)}</span>
                        </div>
                    {/each}
                </div>
                <div class="trend-legend">
                    <span><i class="dot join"></i> 입장</span>
                    <span><i class="dot leave"></i> 퇴장</span>
                </div>
            {/if}
        </section>

        <section>
            <h2>입출입 로그</h2>

            <div class="filter-row">
                <select bind:value={filterRoom} onchange={applyEntranceFilters}>
                    <option value="">전체 방</option>
                    <option value="1">정보방 1</option>
                    <option value="2">정보방 2</option>
                </select>
                <select bind:value={filterEventType} onchange={applyEntranceFilters}>
                    <option value="">전체</option>
                    <option value="join">입장</option>
                    <option value="leave">퇴장</option>
                </select>
                <input
                    type="text"
                    placeholder="닉네임 검색"
                    bind:value={filterSearch}
                    onkeydown={(e) => e.key === "Enter" && applyEntranceFilters()}
                />
                <button onclick={applyEntranceFilters}>검색</button>
            </div>

            <div class="deleted-table">
                <div class="deleted-row entrance-row entrance-head">
                    <span>방</span>
                    <span>닉네임</span>
                    <span>유형</span>
                    <span>시각</span>
                </div>
                {#if entranceLoading}
                    <p class="empty">불러오는 중...</p>
                {:else if entranceLogs.length === 0}
                    <p class="empty">기록이 없습니다.</p>
                {:else}
                    {#each entranceLogs as log}
                        <div class="deleted-row entrance-row">
                            <span>정보방 {log.room}</span>
                            <span>{log.nickname ?? "-"}</span>
                            <span class="badge" class:deleted={log.eventType === "leave"}>
                                {log.eventType === "join" ? "입장" : "퇴장"}
                            </span>
                            <span>{log.occurredAt}</span>
                        </div>
                    {/each}
                {/if}
            </div>

            <div class="pager">
                <button disabled={entrancePage === 1} onclick={() => changeEntrancePage(-1)}>이전</button>
                <span>{entrancePage} 페이지</span>
                <button disabled={entranceLogs.length < entranceLimit} onclick={() => changeEntrancePage(1)}>다음</button>
            </div>
        </section>
    {/if}
</div>

<style>
    .page {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: 1.6rem 0 2rem;
    }

    .page-title {
        font-size: 1.5rem;
        font-weight: 700;
        color: #1c1c1c;
        margin: 0;
    }

    .tab-bar {
        display: flex;
        gap: 0.5rem;
        border-bottom: 1px solid #ececec;
        padding-bottom: 0.2rem;
    }

    .tab-button {
        padding: 0.6rem 1.1rem;
        font-size: 0.92rem;
        font-weight: 600;
        color: #888;
        background: none;
        border: none;
        border-radius: 10px 10px 0 0;
        cursor: pointer;
        box-shadow: none;
        transition: color 0.2s ease, background-color 0.2s ease;
    }

    .tab-button:hover:enabled {
        color: #1c1c1c;
        background-color: #f7f7f7;
        transform: none;
    }

    .tab-button.active {
        color: var(--next-button-color);
        background-color: #fff4e8;
        box-shadow: none;
    }

    .card-row {
        display: flex;
        flex-direction: row;
        gap: 1rem;
        flex-wrap: wrap;
    }

    .info-card {
        flex: 1 1 320px;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 14px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
        padding: 1.4rem 1.6rem;
        display: flex;
        flex-direction: column;
        gap: 0.9rem;
    }

    .info-box {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 1rem;
        flex-wrap: wrap;
    }

    h2 {
        font-size: 1.1rem;
        font-weight: 700;
        color: #1c1c1c;
        margin: 0 0 0.6rem;
    }

    .meta {
        font-size: 0.85rem;
        color: #999;
    }

    textarea {
        width: 100%;
        min-height: 200px;
        padding: 0.9rem 1rem;
        font-size: 0.95rem;
        border: 1px solid #ddd;
        border-radius: 10px;
        resize: vertical;
        box-sizing: border-box;
        transition: border-color 0.2s ease;
    }

    textarea:focus {
        outline: none;
        border-color: var(--next-button-color);
    }

    .card-footer {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    button {
        padding: 0.6rem 1.3rem;
        font-size: 0.92rem;
        font-weight: 600;
        border-radius: 999px;
        background-color: var(--next-button-color);
        color: white;
        border: none;
        cursor: pointer;
        box-shadow: 0 6px 16px rgba(240, 138, 14, 0.25);
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    button:hover:enabled {
        background-color: #e57900;
        transform: translateY(-1px);
    }

    button:disabled {
        background-color: #e3e3e3;
        color: #aaa;
        box-shadow: none;
        cursor: not-allowed;
    }

    .message {
        font-size: 0.88rem;
        font-weight: 600;
        color: var(--usdt-color);
    }

    .message.error {
        color: #c0392b;
    }

    .deleted-card {
        flex: none;
    }

    .keyword-list {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        min-height: 2.2rem;
    }

    .keyword-chip {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        padding: 0.35rem 0.5rem 0.35rem 0.8rem;
        border-radius: 999px;
        font-size: 0.85rem;
        font-weight: 600;
        color: #1c1c1c;
        background: #f2f2f2;
        border: 1px solid #ececec;
    }

    .chip-remove {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1.2rem;
        height: 1.2rem;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: #999;
        font-size: 1rem;
        line-height: 1;
        cursor: pointer;
        box-shadow: none;
    }

    .chip-remove:hover:enabled {
        background: #e3e3e3;
        color: #c0392b;
        transform: none;
    }

    .keyword-input-row {
        display: flex;
        gap: 0.6rem;
    }

    .keyword-input-row input {
        flex: 1;
        padding: 0.6rem 0.9rem;
        font-size: 0.92rem;
        border: 1px solid #ddd;
        border-radius: 10px;
        box-sizing: border-box;
    }

    .keyword-input-row input:focus {
        outline: none;
        border-color: var(--next-button-color);
    }

    .empty {
        font-size: 0.9rem;
        color: #999;
        margin: 0;
    }

    .deleted-table {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
        max-height: 420px;
        overflow-y: auto;
    }

    .deleted-row {
        display: grid;
        grid-template-columns: 5rem 7rem 4.5rem 1fr 1fr 10rem;
        gap: 1rem;
        padding: 0.6rem 0.4rem;
        font-size: 0.88rem;
        color: #333;
        border-bottom: 1px solid #f0f0f0;
    }

    .deleted-row.entrance-row {
        grid-template-columns: 5rem 7rem 4.5rem 10rem;
    }

    .deleted-row.deleted-head,
    .deleted-row.entrance-head {
        font-weight: 700;
        color: #1c1c1c;
        border-bottom: 2px solid #ececec;
    }

    .deleted-row .content {
        white-space: pre-wrap;
        word-break: break-all;
    }

    .badge {
        align-self: start;
        padding: 0.15rem 0.55rem;
        border-radius: 999px;
        font-size: 0.78rem;
        font-weight: 700;
        color: #1c6fd1;
        background: #e8f1fd;
        white-space: nowrap;
    }

    .badge.deleted {
        color: #c0392b;
        background: #fbe9e7;
    }

    section {
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 14px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
        padding: 1.4rem 1.6rem;
    }

    .stat-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(8rem, 1fr));
        gap: 1rem;
    }

    .stat-card {
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 14px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
        padding: 1.2rem 1.4rem;
    }

    .sub-title {
        font-size: 0.85rem;
        color: #999;
        font-weight: 500;
        margin: 0 0 0.6rem;
    }

    .value {
        font-size: 1.5rem;
        color: #1c1c1c;
        font-weight: 700;
        margin: 0;
    }

    .value.negative {
        color: #c0392b;
    }

    .unit {
        font-size: 0.85rem;
        font-weight: 500;
        color: #999;
        margin-left: 0.2rem;
    }

    .filter-row {
        display: flex;
        gap: 0.6rem;
        margin-bottom: 0.9rem;
    }

    .filter-row select,
    .filter-row input {
        padding: 0.5rem 0.7rem;
        border: 1px solid #ddd;
        border-radius: 8px;
        font-size: 0.88rem;
    }

    .filter-row input {
        flex: 1;
    }

    .filter-row button {
        padding: 0.5rem 1.1rem;
        font-size: 0.88rem;
    }

    .pager {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 1rem;
        margin-top: 0.9rem;
        font-size: 0.85rem;
        color: #666;
    }

    .pager button {
        padding: 0.4rem 0.9rem;
        border-radius: 999px;
        border: 1px solid #ddd;
        background: #fff;
        color: #333;
        box-shadow: none;
        cursor: pointer;
    }

    .pager button:disabled {
        opacity: 0.4;
        cursor: default;
    }

    .trend-chart {
        display: flex;
        align-items: flex-end;
        gap: 0.5rem;
        height: 10rem;
        padding-top: 0.5rem;
    }

    .trend-col {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        height: 100%;
    }

    .trend-bars {
        flex: 1;
        display: flex;
        align-items: flex-end;
        gap: 0.2rem;
        width: 100%;
        justify-content: center;
    }

    .trend-bar {
        width: 0.6rem;
        min-height: 2px;
        border-radius: 3px 3px 0 0;
    }

    .trend-bar.join {
        background-color: #2e8b57;
    }

    .trend-bar.leave {
        background-color: #c0392b;
    }

    .trend-label {
        font-size: 0.72rem;
        color: #999;
        margin-top: 0.4rem;
    }

    .trend-legend {
        display: flex;
        gap: 1.2rem;
        margin-top: 0.6rem;
        font-size: 0.82rem;
        color: #666;
    }

    .dot {
        display: inline-block;
        width: 0.6rem;
        height: 0.6rem;
        border-radius: 50%;
        margin-right: 0.3rem;
    }

    .dot.join {
        background-color: #2e8b57;
    }

    .dot.leave {
        background-color: #c0392b;
    }
</style>
