<script lang="ts">
    import Icon from "@iconify/svelte";
    import moment from "moment-timezone";
    import { onMount } from "svelte";

    type Log = {
        id: number;
        source: string;
        text: string;
        matchedText: string | null;
        similarity: string | null;
        verdict: string | null;
        reason: string | null;
        isDuplicate: boolean;
        score: string | null;
        telegramSent: boolean;
        kakaoSent: boolean;
        rejectReason: string | null;
        createdAt: string;
    };

    type Summary = {
        date: string;
        total: number;
        telegramSentCount: number;
        telegramSentRate: number;
        kakaoSentCount: number;
        kakaoSentRate: number;
        duplicates: number;
        duplicateRate: number;
        lowScore: number;
        gptCalled: number;
        gptCallRate: number;
        avgSimilarity: number;
        bySource: Record<string, number>;
    };

    const resultOptions = [
        { value: "", label: "전체" },
        { value: "false", label: "텔레그램 차단" },
        { value: "true", label: "텔레그램 전송" },
    ];

    const rejectReasonLabels: Record<string, string> = {
        duplicate: "중복",
        low_score: "저품질",
        error: "오류",
    };

    let logs: Log[] = $state([]);
    let summary: Summary | null = $state(null);
    let expandedId: number | null = $state(null);
    let loading = $state(false);

    let filterSource = $state("");
    let filterResult = $state("");
    let filterSearch = $state("");
    let page = $state(1);
    const limit = 30;

    onMount(() => {
        loadSummary();
        loadLogs();
    });

    async function loadSummary() {
        const res = await fetch("/api/admin/news-judge-summary");
        const data = await res.json();
        if (data.success) summary = data;
    }

    async function loadLogs() {
        loading = true;
        const params = new URLSearchParams();
        if (filterSource) params.set("source", filterSource);
        if (filterResult) params.set("telegramSent", filterResult);
        if (filterSearch) params.set("search", filterSearch);
        params.set("page", String(page));
        params.set("limit", String(limit));

        const res = await fetch(`/api/admin/news-judge-logs?${params.toString()}`);
        const data = await res.json();
        if (data.success) logs = data.logs;
        loading = false;
    }

    function applyFilters() {
        page = 1;
        loadLogs();
    }

    function changePage(diff: number) {
        page = Math.max(1, page + diff);
        loadLogs();
    }

    function toggleExpand(log: Log) {
        if (!log.verdict) return;
        expandedId = expandedId === log.id ? null : log.id;
    }

    function formatPercent(v: number) {
        return `${(v * 100).toFixed(1)}%`;
    }

    function isBorderline(similarity: string | null) {
        if (similarity === null) return false;
        const v = parseFloat(similarity);
        return v >= 0.55 && v <= 0.65;
    }
</script>

<div class="page">
    <h1>뉴스 중복판단</h1>

    {#if summary}
        <div class="stat-grid">
            <div class="stat-card">
                <p class="sub-title">오늘 처리된 뉴스</p>
                <p class="value">{summary.total}<span class="unit">건</span></p>
            </div>
            <div class="stat-card">
                <p class="sub-title">텔레그램 전송</p>
                <p class="value">{summary.telegramSentCount}<span class="unit">건</span></p>
            </div>
            <div class="stat-card">
                <p class="sub-title">카카오 전송</p>
                <p class="value">{summary.kakaoSentCount}<span class="unit">건</span></p>
            </div>
            <div class="stat-card">
                <p class="sub-title">중복으로 차단</p>
                <p class="value">{summary.duplicates}<span class="unit">건</span></p>
            </div>
            <div class="stat-card">
                <p class="sub-title">저품질로 차단</p>
                <p class="value">{summary.lowScore}<span class="unit">건</span></p>
            </div>
            <div class="stat-card">
                <p class="sub-title">GPT 판정 호출률</p>
                <p class="value">{formatPercent(summary.gptCallRate)}</p>
            </div>
            <div class="stat-card">
                <p class="sub-title">평균 유사도</p>
                <p class="value">{summary.avgSimilarity.toFixed(3)}</p>
            </div>
        </div>
    {/if}

    <section>
        <h2>판단 로그</h2>

        <div class="filter-row">
            <input
                type="text"
                placeholder="출처 검색 (예: coinness, 트위터 유저네임)"
                bind:value={filterSource}
                onkeydown={(e) => e.key === "Enter" && applyFilters()}
            />
            <select bind:value={filterResult} onchange={applyFilters}>
                {#each resultOptions as opt}
                    <option value={opt.value}>{opt.label}</option>
                {/each}
            </select>
            <input type="text" placeholder="뉴스 텍스트 검색" bind:value={filterSearch} onkeydown={(e) => e.key === "Enter" && applyFilters()} />
            <button onclick={applyFilters}>검색</button>
        </div>

        <div class="log-list">
            {#if loading}
                <div class="empty">불러오는 중...</div>
            {:else if logs.length === 0}
                <div class="empty">로그가 없습니다.</div>
            {:else}
                {#each logs as log}
                    <div class="log-item" class:borderline={isBorderline(log.similarity)}>
                        <button class="log-summary" class:disabled={!log.verdict} onclick={() => toggleExpand(log)}>
                            <span class="col time">{moment(log.createdAt).tz("Asia/Seoul").format("MM-DD HH:mm")}</span>
                            <span class="col source">{log.source}</span>
                            <span class="col sim">{log.similarity ? parseFloat(log.similarity).toFixed(3) : "-"}</span>
                            <span class="col verdict">{log.verdict ?? "(미판정)"}</span>
                            <span class="col channel" class:blocked={!log.telegramSent}>TG {log.telegramSent ? "✓" : "✗"}</span>
                            <span class="col channel" class:blocked={!log.kakaoSent}>카톡 {log.kakaoSent ? "✓" : "✗"}</span>
                            {#if log.rejectReason}
                                <span class="col reject-reason">{rejectReasonLabels[log.rejectReason] ?? log.rejectReason}</span>
                            {/if}
                            <span class="col text-preview">{log.text.substring(0, 60)}</span>
                            {#if log.verdict}
                                <Icon icon={expandedId === log.id ? "mdi:chevron-up" : "mdi:chevron-down"} width="18" height="18" />
                            {/if}
                        </button>

                        {#if expandedId === log.id}
                            <div class="log-detail">
                                {#if log.reason}
                                    <p class="reason"><b>이유</b> : {log.reason}</p>
                                {/if}
                                <div class="compare">
                                    <div class="compare-col">
                                        <p class="compare-title">신규</p>
                                        <div class="compare-text">{log.text}</div>
                                    </div>
                                    <div class="compare-col">
                                        <p class="compare-title">비교대상</p>
                                        <div class="compare-text">{log.matchedText ?? "(유사 후보 없음)"}</div>
                                    </div>
                                </div>
                            </div>
                        {/if}
                    </div>
                {/each}
            {/if}
        </div>

        <div class="pager">
            <button disabled={page === 1} onclick={() => changePage(-1)}>이전</button>
            <span>{page} 페이지</span>
            <button disabled={logs.length < limit} onclick={() => changePage(1)}>다음</button>
        </div>
    </section>
</div>

<style>
    .page {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 1.4rem;
        padding: 1.6rem 0 2rem;
    }

    h1 {
        font-size: 1.5rem;
        font-weight: 700;
        color: #1c1c1c;
        margin: 0;
    }

    h2 {
        font-size: 1.1rem;
        font-weight: 700;
        margin: 0 0 0.6rem;
        color: #1c1c1c;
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

    .unit {
        font-size: 0.85rem;
        font-weight: 500;
        color: #999;
        margin-left: 0.2rem;
    }

    section {
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 14px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
        padding: 1.4rem 1.6rem;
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
        font-weight: 600;
        border-radius: 999px;
        background-color: var(--next-button-color);
        color: white;
        border: none;
        cursor: pointer;
    }

    .log-list {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
        max-height: 32rem;
        overflow-y: auto;
    }

    .empty {
        padding: 1.5rem 0;
        text-align: center;
        color: #999;
        font-size: 0.9rem;
    }

    .log-item {
        border: 1px solid #f0f0f0;
        border-radius: 10px;
    }

    .log-item.borderline {
        border-color: #f0b429;
        background: #fffbf0;
    }

    .log-summary {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 0.8rem;
        padding: 0.6rem 0.9rem;
        background: none;
        border: none;
        cursor: pointer;
        text-align: left;
        font-size: 0.85rem;
    }

    .log-summary.disabled {
        cursor: default;
    }

    .col {
        flex-shrink: 0;
        color: #444;
    }

    .col.time {
        width: 5.5rem;
        color: #888;
    }

    .col.source {
        width: 6rem;
        font-weight: 600;
    }

    .col.sim {
        width: 3.5rem;
    }

    .col.verdict {
        width: 5rem;
    }

    .col.channel {
        width: 3.5rem;
        font-weight: 700;
        color: #2e8b57;
    }

    .col.channel.blocked {
        color: #c0392b;
    }

    .col.reject-reason {
        width: 3.5rem;
        font-weight: 600;
        color: #c0392b;
    }

    .col.text-preview {
        flex: 1;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        color: #666;
    }

    .log-detail {
        padding: 0.8rem 1rem 1rem;
        border-top: 1px solid #f0f0f0;
    }

    .reason {
        font-size: 0.85rem;
        color: #444;
        margin: 0 0 0.7rem;
    }

    .compare {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.8rem;
    }

    .compare-title {
        font-size: 0.78rem;
        font-weight: 700;
        color: #999;
        margin: 0 0 0.3rem;
    }

    .compare-text {
        font-size: 0.84rem;
        color: #333;
        line-height: 1.5;
        white-space: pre-wrap;
        background: #fafafa;
        border-radius: 8px;
        padding: 0.7rem 0.8rem;
        max-height: 14rem;
        overflow-y: auto;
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
        cursor: pointer;
    }

    .pager button:disabled {
        opacity: 0.4;
        cursor: default;
    }
</style>
