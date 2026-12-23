<script lang="ts">
    import Icon from "@iconify/svelte";
    const { data } = $props();

    let authToken = $state("");
    let authUpdated = $state("");
    let binanceCookie = $state("");
    let cookieUpdated = $state("");
    let binanceCSRF = $state("");
    let csrfUpdated = $state("");
    let refreshHelper = $state("");
    let paybackHistories: any[] = $state(data.paybackHistory);
    let withdrawHistories: any[] = $state(data.withdrawHistory);

    async function getUpdatedAt() {
        const res = await fetch("/api/admin/get-auth-updated", {
            credentials: "include",
        });

        const { updatedAt } = await res.json();

        authUpdated = updatedAt;
    }

    async function getInfoUpdated(key: string) {
        const res = await fetch("/api/admin/get-info-updated", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ key }),
        });

        const { updatedAt } = await res.json();

        return updatedAt;
    }

    async function saveInfo(key: string, value: string) {
        const res = await fetch("/api/admin/save-info", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ key, value: value.trim() }),
        });
        authToken = "";

        const data = await res.json();

        if (res.ok && data.success) {
            alert("저장 완료");
        } else alert("저장 실패");
    }

    async function saveAuth() {
        const res = await fetch("/api/admin/save-auth-token", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ token: authToken.trim() }),
        });
        authToken = "";

        const data = await res.json();

        if (res.ok && data.success) {
            alert("저장 완료");
            getUpdatedAt();
        } else alert("저장 실패");
    }

    async function updatePayback() {
        refreshHelper = "업데이트 중..";
        try {
            const res = await fetch("/api/admin/refresh-payback", {
                method: "POST",
            });

            const data = await res.json();

            if (res.ok && data.success) {
                refreshHelper = `유저 업데이트 요청 완료`;
            } else refreshHelper = "업데이트 실패";
        } catch (error) {
            refreshHelper = "업데이트 실패";
        }
    }

    async function runPayback() {
        refreshHelper = "인출 요청 중..";
        try {
            const res = await fetch("/api/admin/run-payback", {
                method: "POST",
            });

            const data = await res.json();

            if (res.ok && data.success) {
                refreshHelper = `인출 요청 완료`;
            } else refreshHelper = "인출 요청 실패";
        } catch (error) {
            refreshHelper = "인출 요청 실패";
        }
    }

    async function handleRefresh() {
        const res = await fetch("/api/admin/get-jobs");
        const data = await res.json();

        paybackHistories = data.paybackHistory;
        withdrawHistories = data.withdrawHistory;
    }

    $effect(() => {
        getUpdatedAt();
        Promise.all([
            (async () => {
                cookieUpdated = await getInfoUpdated("binance-cookie");
            })(),
            (async () => {
                csrfUpdated = await getInfoUpdated("binance-csrf");
            })(),
        ]);
    });
</script>

<div class="page">
    <h1>페이백 대시보드</h1>

    <section>
        <h2>토큰 업데이트</h2>
        <div class={"row"}>
            <textarea rows={1} cols={16} bind:value={authToken}></textarea>
            <button onclick={saveAuth}>Update</button>
        </div>
        <p class="meta">마지막 업데이트 : {authUpdated}</p>
        <p>auth token은 하루가 지나면 초기화됩니다.</p>
        <p>마지막 업데이트로부터 하루가 지났다면 위 입력창에 토큰을 입력하시고 업데이트를 눌러주세요.</p>
    </section>
    <section>
        <h2>Binance Cookie 업데이트</h2>
        <div class={"row"}>
            <textarea rows={1} cols={16} bind:value={binanceCookie}></textarea>
            <button
                onclick={async () => {
                    await saveInfo("binance-cookie", binanceCookie);
                    binanceCookie = "";
                    const updated = await getInfoUpdated("binance-cookie");
                    cookieUpdated = updated;
                }}>Update</button
            >
        </div>
        <p class="meta">마지막 업데이트 : {cookieUpdated}</p>
    </section>
    <section>
        <h2>Binance CSRF 업데이트</h2>
        <div class={"row"}>
            <textarea rows={1} cols={16} bind:value={binanceCSRF}></textarea>
            <button
                onclick={async () => {
                    await saveInfo("binance-csrf", binanceCSRF);
                    binanceCSRF = "";
                    const updated = await getInfoUpdated("binance-csrf");
                    csrfUpdated = updated;
                }}>Update</button
            >
        </div>
        <p class="meta">마지막 업데이트 : {csrfUpdated}</p>
    </section>
    <section>
        <div class={"row"}>
            <h2>페이백 업데이트</h2>
            <button onclick={updatePayback}>Update</button>
        </div>
        <p class="helper">{refreshHelper}</p>
        <p>해당 버튼을 눌러 페이백을 계산한 뒤, 유저들에게 반영이 가능합니다.</p>
    </section>
    <section>
        <div class={"row"}>
            <h2>인출</h2>
            <button onclick={runPayback}>Update</button>
        </div>
        <p class="helper">{refreshHelper}</p>
        <p>해당 버튼을 눌러 10달러 이상인 유저들 대상으로 인출을 실행합니다.</p>
    </section>

    <section>
        <div class="row" style="justify-content : space-between">
            <h2>페이백 업데이트 기록</h2>
            <button onclick={handleRefresh} class="refresh-button">
                <Icon icon={"mdi:refresh"} class="icon" width="20" height="20" />
            </button>
        </div>
        <div class="table-outer-wrapper">
            <div class="table-inner-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>거래소</th>
                            <th>타입</th>
                            <th>상태</th>
                            <th>반영된 유저 수</th>
                            <th>날짜</th>
                        </tr>
                    </thead>
                    <tbody>
                        {#each paybackHistories as h}
                            <tr>
                                <td>
                                    <span>{h.name}</span>
                                </td>
                                <td>{h.type}</td>
                                <td>{h.status}</td>
                                <td>{h.affectedRows}</td>
                                <td>{h.executed}</td>
                            </tr>
                        {/each}
                    </tbody>
                </table>
            </div>
        </div>
    </section>

    <section>
        <div class="row" style="justify-content : space-between">
            <h2>인출 기록</h2>
            <button onclick={handleRefresh} class="refresh-button">
                <Icon icon={"mdi:refresh"} class="icon" width="20" height="20" />
            </button>
        </div>
        <div class="table-outer-wrapper">
            <div class="table-inner-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>거래소</th>
                            <th>타입</th>
                            <th>상태</th>
                            <th>UID</th>
                            <th>금액</th>
                            <th>로그</th>
                            <th>날짜</th>
                        </tr>
                    </thead>
                    <tbody>
                        {#each withdrawHistories as h}
                            <tr>
                                <td>
                                    <span>{h.name}</span>
                                </td>
                                <td>{h.type}</td>
                                <td>{h.status}</td>
                                <td>{h.uid}</td>
                                <td>{h.amount}USDT</td>
                                <td>{h.log}</td>
                                <td>{h.executed}</td>
                            </tr>
                        {/each}
                    </tbody>
                </table>
            </div>
        </div>
    </section>
</div>

<style>
    .page {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        width: 100%;
        padding: 1.6rem 0 2rem;
    }

    h1 {
        font-size: 1.5rem;
        font-weight: 700;
        text-align: left;
        margin: 0;
        color: #1c1c1c;
    }

    .row {
        display: flex;
        align-items: center;
        gap: 1rem;
        width: 100%;
        justify-content: flex-start;
        align-items: stretch;
        flex-wrap: wrap;
        margin: 1rem 0;
    }

    section {
        margin: 0;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 14px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
        padding: 1.4rem 1.6rem;
    }

    p {
        white-space: normal;
        word-break: keep-all;
        margin: 0;
        font-size: 0.92rem;
        color: #666;
    }

    .meta {
        color: #999;
        font-size: 0.85rem;
    }

    .helper {
        color: var(--usdt-color);
        font-weight: 600;
    }

    textarea {
        flex: 1;
        padding: 0.6rem 0.8rem;
        border: 1px solid #ddd;
        border-radius: 8px;
        font-size: 0.92rem;
        resize: vertical;
        transition: border-color 0.2s ease;
    }

    textarea:focus {
        outline: none;
        border-color: var(--next-button-color);
    }

    button {
        padding: 0.5rem 1.1rem;
        font-size: 0.92rem;
        font-weight: 600;
        border-radius: 999px;
        background-color: var(--next-button-color);
        color: white;
        border: none;
        cursor: pointer;
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    button:hover:enabled {
        background-color: #e57900;
        transform: translateY(-1px);
    }

    button:disabled {
        background-color: #e3e3e3;
        color: #aaa;
        cursor: not-allowed;
    }

    h2 {
        font-size: 1.1rem;
        font-weight: 700;
        display: flex;
        margin: 0 0 0.4rem;
        align-items: center;
        color: #1c1c1c;
    }

    .row h2 {
        margin: 0;
        flex: 1;
    }

    .table-outer-wrapper {
        overflow-x: auto; /* 수평 스크롤 허용 */
        margin-top: 0.8rem;
        border: 1px solid #ececec;
        border-radius: 10px;
    }

    .table-inner-wrapper {
        max-height: calc(36px * 6);
        overflow-y: auto;
    }

    table {
        border-collapse: collapse;
        min-width: 100%;
    }

    th,
    td {
        border-bottom: 1px solid #f1f1f1;
        padding: 0.6rem 0.8rem;
        height: 24px;
        white-space: nowrap;
        font-size: 0.88rem;
    }

    thead th {
        background-color: #f0f1f3;
        color: #666;
        font-size: 0.78rem;
        font-weight: 700;
        letter-spacing: 0.02em;
        position: sticky;
        top: 0;
        z-index: 1;
    }

    tbody tr:hover {
        background-color: #fafafa;
    }

    .refresh-button {
        border: none;
        background: transparent;
        cursor: pointer;
        padding: 6px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        color: #888;
        transition: background 0.2s;
    }
    .refresh-button:hover {
        background: rgba(0, 0, 0, 0.05);
        color: var(--next-button-color);
    }

    @media (max-width: 768px) {
        section {
            padding: 1.1rem 1.2rem;
        }

        .row {
            justify-content: space-between;
        }
    }
</style>
