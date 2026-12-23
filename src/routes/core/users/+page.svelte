<script lang="ts">
    import UserRegisterModal from "$components/admin/UserRegisterModal.svelte";
    import SortButton from "$components/SortButton.svelte";

    type UserData = (typeof datas)[number];

    const { data } = $props();

    let showRegisterModal = $state(false);
    let datas = $state(data.users);
    let sortKey = $state({ get: (data: UserData) => data.createdAt.getTime(), dir: "desc", key: "userId" });

    const nfUSDT = new Intl.NumberFormat("en-US", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
    const dfKR = new Intl.DateTimeFormat("ko-KR", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" });

    function formatUSDT(v: number | null) {
        if (v == null || isNaN(+v)) return "—";
        return `${nfUSDT.format(+v)} USDT`;
    }

    function formatDate(d: Date) {
        try {
            return dfKR.format(new Date(d)).replaceAll(". ", "-").replace(".", "");
        } catch {
            return "—";
        }
    }

    const sorted = $derived(
        [...datas].sort((a, b) => {
            const av = sortKey.get(a);
            const bv = sortKey.get(b);
            const dir = sortKey.dir === "asc" ? 1 : -1;

            if (av == null && bv == null) return 0;
            if (av == null) return 1;
            if (bv == null) return -1;

            return (av - bv) * dir;
        }),
    );
</script>

<UserRegisterModal
    open={showRegisterModal}
    onClose={() => {
        showRegisterModal = false;
    }}
></UserRegisterModal>

<div class="page-header">
    <h1>유저 목록</h1>
    <button
        class="primary-button"
        onclick={() => {
            showRegisterModal = true;
        }}
    >
        수동 페이백 등록
    </button>
</div>
<div class="user-table-wrap">
    <table class="user-table">
        <colgroup>
            <!-- 비율/최소폭을 동시에 잡고 싶으면 %, px 섞어도 됨 -->
            <col style="width:24%" />
            <col style="width:12%" />
            <col style="width:12%" />
            <col style="width:12%" />
            <col style="width:12%" />
            <col style="width:12%" />
            <col style="width:12%" />
            <col style="width:14%" />
            <col style="width:14%" />
        </colgroup>

        <thead>
            <tr>
                <th scope="col">
                    <div class="th">
                        <span class="label">이메일</span>
                    </div>
                </th>
                <th scope="col">
                    <div class="th">
                        <span class="label">닉네임</span>
                    </div>
                </th>
                <th scope="col">
                    <div class="th">
                        <span class="label">거래소</span>
                    </div>
                </th>
                <th scope="col">
                    <div class="th">
                        <span class="label">UID</span>
                    </div>
                </th>
                <th scope="col">
                    <div class="th">
                        <span class="label">어제 받은 페이백</span>
                        <SortButton bind:sortKey label="yesterday" get={(d: UserData) => d.yesterday} />
                    </div>
                </th>
                <th scope="col">
                    <div class="th">
                        <span class="label">남은 페이백</span>
                        <SortButton bind:sortKey label="remain" get={(d: UserData) => d.remain} />
                    </div>
                </th>
                <th scope="col">
                    <div class="th">
                        <span class="label">토탈 페이백</span>
                        <SortButton bind:sortKey label="total" get={(d: UserData) => d.total} />
                    </div>
                </th>
                <th scope="col">
                    <div class="th">
                        <span class="label">등록 날짜</span>
                        <SortButton bind:sortKey label="created_at" get={(d: UserData) => d.createdAt} />
                    </div>
                </th>
                <th scope="col">
                    <div class="th">
                        <span class="label">가입 날짜</span>
                        <SortButton bind:sortKey label="created_at" get={(d: UserData) => d.user?.createdAt} />
                    </div>
                </th>
            </tr>
        </thead>

        <tbody>
            {#each sorted as { user, yesterday, total, remain, id, uid, createdAt, exchangeName } (id)}
                <tr>
                    <td class="truncate">{user?.email ?? "-"}</td>
                    <td class="truncate">{user?.nickname ?? "-"}</td>
                    <td class="truncate">{exchangeName}</td>
                    <td class="truncate">{uid}</td>
                    <td class="num">{formatUSDT(yesterday)}</td>
                    <td class="num">{formatUSDT(remain)}</td>
                    <td class="num">{formatUSDT(total)}</td>
                    <td>{formatDate(createdAt)}</td>
                    <td>{user?.createdAt ? formatDate(user?.createdAt) : "-"}</td>
                </tr>
            {/each}
        </tbody>
    </table>
</div>

<style>
    .page-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        margin: 1.6rem 0 0;
    }

    h1 {
        font-size: 1.5rem;
        font-weight: 700;
        text-align: left;
        margin: 0;
        color: #1c1c1c;
    }

    .primary-button {
        padding: 0.7rem 1.4rem;
        font-size: 0.92rem;
        font-weight: 600;
        background-color: var(--next-button-color);
        color: #fff;
        border: none;
        border-radius: 999px;
        cursor: pointer;
        box-shadow: 0 6px 16px rgba(240, 138, 14, 0.25);
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    .primary-button:hover {
        background-color: #e57900;
        transform: translateY(-1px);
    }

    .user-table-wrap {
        width: 100%;
        overflow: auto;
        margin-top: 1.2rem;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 14px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
        /* iOS에서 sticky 끊김 방지용 */
        -webkit-overflow-scrolling: touch;
        margin-bottom: 2rem;
    }

    .user-table {
        width: 100%;
        border-collapse: collapse;
        border-spacing: 0;
        table-layout: fixed; /* 열이 비율대로 꽉 차도록 */
        font-size: 0.85rem;
    }

    /* 헤더 */
    thead th {
        position: sticky;
        top: 0;
        z-index: 1;
        background: #f0f1f3;
        text-align: left;
        padding: 0; /* 내부 .th가 패딩을 가짐 */
        border-bottom: 1px solid #e4e5e8;
    }
    thead .th {
        display: flex;
        align-items: center;
        justify-content: space-between; /* 라벨—정렬버튼 좌우 배치 */
        gap: 0.5rem;
        padding: 0.9rem 1rem; /* 헤더 패딩 */
    }

    /* 라벨은 말줄임 허용 */
    thead .label {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-weight: 700;
        color: #666;
        font-size: 0.78rem;
        letter-spacing: 0.02em;
    }

    tbody tr {
        transition: background-color 0.15s ease;
    }

    tbody tr:hover {
        background-color: #fafafa;
    }

    tbody td {
        padding: 0.9rem 1rem;
        border-top: 1px solid #f1f1f1;
        vertical-align: middle;
        color: #333;
    }

    /* 공통 유틸 */
    .truncate {
        min-width: 0; /* table-layout:fixed에서 말줄임 필수 */
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .num {
        text-align: right;
        white-space: nowrap;
        color: var(--usdt-color);
        font-weight: 600;
    }
</style>
