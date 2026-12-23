<script lang="ts">
    export let data;
    const { inquiries } = data;
</script>

<h1>문의 목록 (관리자)</h1>
<div class="container">
    {#if inquiries.length === 0}
        <p class="empty">등록된 문의가 없습니다.</p>
    {:else}
        <!-- 데스크탑용 테이블 -->
        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>번호</th>
                        <th>제목</th>
                        <th>이메일</th>
                        <th>작성일</th>
                        <th>상태</th>
                        <th>관리</th>
                    </tr>
                </thead>
                <tbody>
                    {#each inquiries as inquiry}
                        <tr>
                            <td>{inquiry.id}</td>
                            <td>{inquiry.title}</td>
                            <td>{inquiry.email}</td>
                            <td>{inquiry.createdAt}</td>
                            <td>
                                <span class="status-badge" class:done={!!inquiry.response}>
                                    {inquiry.response ? "답변 완료" : "미답변"}
                                </span>
                            </td>
                            <td>
                                <a class="link" href={`/core/inquiry/${inquiry.id}`}>답변하기</a>
                            </td>
                        </tr>
                    {/each}
                </tbody>
            </table>
        </div>

        <!-- 모바일 카드 뷰 -->
        <div class="mobile-list">
            {#each inquiries as inquiry}
                <div class="card">
                    <p><strong>번호:</strong> {inquiry.id}</p>
                    <p><strong>제목:</strong> {inquiry.title}</p>
                    <p><strong>이메일:</strong> {inquiry.email}</p>
                    <p><strong>작성일:</strong> {inquiry.createdAt}</p>
                    <p>
                        <strong>상태:</strong>
                        <span class="status-badge" class:done={!!inquiry.response}>
                            {inquiry.response ? "답변 완료" : "미답변"}
                        </span>
                    </p>
                    <p>
                        <a class="link" href={`/core/inquiry/${inquiry.id}`}>답변하기</a>
                    </p>
                </div>
            {/each}
        </div>
    {/if}
</div>

<style>
    .container {
        max-width: 900px;
        width: 100%;
        margin: 0 auto;
        padding: 1.6rem 0 2rem;
    }

    h1 {
        font-size: 1.5rem;
        font-weight: 700;
        color: #1c1c1c;
        margin: 1.6rem auto 0;
        max-width: 900px;
        text-align: left;
    }

    .empty {
        text-align: center;
        color: #999;
        padding: 2rem 0;
    }

    .table-wrap {
        width: 100%;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 14px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
        overflow: hidden;
    }

    table {
        width: 100%;
        border-collapse: collapse;
    }

    th,
    td {
        padding: 0.85rem 1rem;
        border-bottom: 1px solid #f1f1f1;
        text-align: left;
        font-size: 0.92rem;
    }

    th {
        background: #f0f1f3;
        color: #666;
        font-size: 0.78rem;
        font-weight: 700;
        letter-spacing: 0.02em;
    }

    tbody tr:hover {
        background: #fafafa;
    }

    tbody tr:last-child td {
        border-bottom: none;
    }

    .status-badge {
        font-size: 0.8rem;
        font-weight: 700;
        color: #d35400;
        background: rgba(211, 84, 0, 0.1);
        padding: 0.3rem 0.6rem;
        border-radius: 999px;
        white-space: nowrap;
    }

    .status-badge.done {
        color: var(--usdt-color);
        background: rgba(90, 189, 125, 0.12);
    }

    a.link {
        color: var(--next-button-color);
        font-weight: 600;
        text-decoration: none;
    }

    a.link:hover {
        text-decoration: underline;
    }

    /* 모바일 카드 스타일 */
    .mobile-list {
        display: none;
    }

    .card {
        border: 1px solid #ececec;
        border-radius: 12px;
        padding: 1rem 1.1rem;
        margin-bottom: 0.8rem;
        background: #fff;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
    }

    .card p {
        margin: 0.4rem 0;
        font-size: 0.92rem;
        color: #333;
    }

    @media (max-width: 768px) {
        table,
        .table-wrap {
            display: none;
        }

        .mobile-list {
            display: block;
        }
    }
</style>
