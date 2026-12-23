<script lang="ts">
    const { data } = $props();

    let requests: UserExchange[] = $state(data.list);

    async function fetchExchangeRequests() {
        try {
            const res = await fetch("/api/admin/exchange-requests", {
                credentials: "include",
            });

            if (res.ok) {
                const data = await res.json();
                requests = data;
            }
        } catch (err) {
            console.error("신청 목록 불러오기 실패:", err);
        }
    }

    async function verifyRequest(reqId: number, status: string) {
        try {
            const res = await fetch(`/api/admin/set-exchange`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id: reqId, status }),
            });
            if (res.ok) {
                await fetchExchangeRequests();
            } else {
                alert("상태 변경 실패");
            }
        } catch (e) {
            console.error(e);
            alert("에러가 발생했습니다.");
        }
    }

    async function deleteRequest(reqId: number) {
        try {
            const res = await fetch(`/api/admin/delete-exchange`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id: reqId }),
            });
            if (res.ok) {
                await fetchExchangeRequests();
            } else {
                alert("삭제 실패");
            }
        } catch (e) {
            console.error(e);
            alert("에러가 발생했습니다.");
        }
    }

    async function handleRegister(req: UserExchange) {
        try {
            if (confirm(`정말 ${req.status == "pending" ? "등록" : "취소"}하시겠습니까?`)) {
                verifyRequest(req.id, req.status == "pending" ? "verified" : "pending");
            }
        } catch (e) {
            console.error(e);
            alert("에러가 발생했습니다.");
        }
    }
    async function handleDelete(req: UserExchange) {
        try {
            if (confirm(`정말 삭제하시겠습니까?`)) {
                deleteRequest(req.id);
            }
        } catch (e) {
            console.error(e);
            alert("에러가 발생했습니다.");
        }
    }
</script>

<h1>거래소 신청 목록</h1>
<div class="container">
    {#if requests.length === 0}
        <p class="empty">아직 신청 내역이 없습니다.</p>
    {:else}
        <div class="table">
            <div class="header">
                <div>거래소</div>
                <div>UID</div>
                <div>email</div>
                <div>닉네임</div>
                <div>신청일</div>
                <div>상태</div>
                <div>등록하기</div>
                <div>삭제하기</div>
            </div>
            {#each requests as req}
                <div class="row">
                    <div data-label="거래소">{req.exchangeName}</div>
                    <div data-label="UID">{req.uid}</div>
                    <div data-label="email">{req.email}</div>
                    <div data-label="닉네임">{req.nickname}</div>
                    <div data-label="신청일">{req.createdAt}</div>
                    <div data-label="상태">
                        <span class="status-badge" class:verified={req.status === "verified"}>
                            {req.status == "verified" ? "완료" : "대기 중"}
                        </span>
                    </div>
                    <button class="action register" class:verified={req.status === "verified"} onclick={() => handleRegister(req)}>
                        {req.status === "verified" ? "취소" : "등록"}
                    </button>
                    <button class="action delete" onclick={() => handleDelete(req)}> 삭제 </button>
                </div>
            {/each}
        </div>
    {/if}
</div>

<style>
    .container {
        width: 100%;
        box-sizing: border-box;
        margin-top: 1.6rem;
    }

    h1 {
        font-size: 1.5rem;
        font-weight: 700;
        color: #1c1c1c;
        margin: 1.6rem 0 0;
    }

    .empty {
        text-align: center;
        color: #999;
        font-size: 1rem;
        padding: 2rem 0;
    }

    .table {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
    }

    .header,
    .row {
        display: grid;
        grid-template-columns: 0.8fr 1fr 2fr 1fr 1.6fr 0.7fr 1fr 1fr;
        padding: 0.9rem 1rem;
        border-radius: 10px;
        font-size: 0.9rem;
        align-items: center;
        gap: 0.5rem;
    }

    .header {
        font-weight: 700;
        background: #f0f1f3;
        color: #666;
        font-size: 0.8rem;
        letter-spacing: 0.02em;
    }

    .row {
        background: #fff;
        border: 1px solid #ececec;
        transition: background-color 0.15s ease;
    }

    .row:hover {
        background: #fafafa;
    }

    .header div,
    .row div {
        word-break: break-word;
        min-width: 0;
    }

    .status-badge {
        font-size: 0.8rem;
        font-weight: 700;
        color: #999;
        background: #f1f1f1;
        padding: 0.3rem 0.6rem;
        border-radius: 999px;
        white-space: nowrap;
    }

    .status-badge.verified {
        color: var(--usdt-color);
        background: rgba(90, 189, 125, 0.12);
    }

    button.action {
        width: auto;
        max-width: 100%;
        justify-self: start;
        padding: 0.35rem 0.7rem;
        background: #fff;
        border-radius: 999px;
        font-size: 0.76rem;
        font-weight: 600;
        white-space: nowrap;
        cursor: pointer;
        transition: background-color 0.2s ease, color 0.2s ease;
    }

    button.register {
        border: 1px solid #f7d9b5;
        color: var(--next-button-color);
    }

    button.register:hover {
        background: rgba(240, 138, 14, 0.08);
    }

    button.register.verified {
        border: 1px solid #f3c5cb;
        color: #c0392b;
    }

    button.register.verified:hover {
        background: #fdf1f2;
    }

    button.delete {
        border: 1px solid #ddd;
        color: #888;
    }

    button.delete:hover {
        border-color: #c0392b;
        color: #c0392b;
    }

    @media (max-width: 600px) {
        .header,
        .row {
            grid-template-columns: 1fr 1fr;
            grid-template-rows: auto auto auto;
            row-gap: 6px;
        }

        .header div:nth-child(3),
        .row div:nth-child(3),
        .header div:nth-child(4),
        .row div:nth-child(4),
        .header div:nth-child(5),
        .row div:nth-child(5) {
            grid-column: span 2;
        }

        .header {
            display: none;
        }

        .row {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            padding: 1rem;
            gap: 0.6rem;
            font-size: 0.9rem;
            min-width: 80%;
            border-radius: 14px;
        }

        .row > div,
        .row > button {
            width: 100%;
        }

        .row > div::before {
            content: attr(data-label) " : ";
            font-weight: 700;
            color: #999;
            display: inline-block;
            width: auto;
            margin-right: 0.5rem;
        }
    }
</style>
