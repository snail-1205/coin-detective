<script lang="ts">
    import Icon from "@iconify/svelte";
    let paybackList: any[] = $state([]);
    let loading = $state(true);

    async function getRecentPayback() {
        const res = await fetch("/api/get-recent-payback");
        const data = await res.json();
        if (data.success) {
            paybackList = data.data;
            loading = false;
        }
    }

    $effect(() => {
        getRecentPayback();
    });
</script>

<section>
    <span class="eyebrow">Live Activity</span>
    <h1>Coin Detective’s Latest Cashback Activity</h1>
    <p>Here’s a list of recent cashback rewards received by users.<br />Cashback is returned in USDT (Tether).</p>

    {#if loading}
        <div class="spin">
            <Icon icon="ph:spinner" width="64" height="64" />
        </div>
    {:else}
        <div class="card-stack mobile-only">
            {#each paybackList as p}
                <div class="card">
                    <div class="field">
                        <span class="label">Exchange</span>
                        <span class="value">{p.exchange}</span>
                    </div>
                    <div class="field">
                        <span class="label">UID</span>
                        <span class="value">{p.uid}</span>
                    </div>
                    <div class="field">
                        <span class="label">Cashback</span>
                        <span class="value amount">{p.amount}</span>
                    </div>
                    <div class="field">
                        <span class="label">Date</span>
                        <span class="value">{p.date}</span>
                    </div>
                </div>
            {/each}
        </div>

        <div class="desktop-table desktop-only">
            <div class="table-row table-header">
                <div>Exchange</div>
                <div>UID</div>
                <div>Cashback</div>
                <div>Date</div>
            </div>
            {#each paybackList as p}
                <div class="table-row">
                    <div>{p.exchange}</div>
                    <div>{p.uid}</div>
                    <div class="amount">{p.amount}</div>
                    <div>{p.date}</div>
                </div>
            {/each}
        </div>
    {/if}
</section>

<style>
    section {
        width: 100%;
        padding: 2.4rem 1.6rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 18px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
    }

    .eyebrow {
        display: inline-block;
        font-size: 0.78rem;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--usdt-color);
        background: rgba(90, 189, 125, 0.12);
        padding: 0.3rem 0.7rem;
        border-radius: 999px;
        margin-bottom: 0.9rem;
    }

    h1 {
        color: #1c1c1c;
        font-size: 1.7rem;
        font-weight: 700;
        letter-spacing: -0.01em;
        margin-bottom: 0.6rem;
        text-align: center;
    }

    p {
        font-size: 1rem;
        line-height: 1.6;
        margin-bottom: 2rem;
        color: #6b6b6b;
        text-align: center;
    }

    .card-stack {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.8rem;
    }

    .card {
        background: #fafafa;
        border: 1px solid #eee;
        border-radius: 12px;
        padding: 1rem 1.1rem;
        text-align: left;
    }

    .field {
        display: flex;
        justify-content: space-between;
        padding: 0.3rem 0;
    }

    .field:not(:last-child) {
        border-bottom: 1px solid #eee;
    }

    .label {
        font-weight: 600;
        color: #999;
        font-size: 0.92rem;
    }

    .value {
        font-weight: 600;
        color: #222;
        font-size: 0.92rem;
    }

    .value.amount {
        color: var(--usdt-color);
    }

    .desktop-table {
        display: flex;
        flex-direction: column;
        width: 100%;
        font-size: 0.98rem;
        border: 1px solid #eee;
        border-radius: 12px;
        overflow: hidden;
    }

    .table-row {
        display: flex;
        justify-content: space-between;
        background: #fff;
        padding: 0.9rem 1rem;
    }

    .table-row:not(.table-header):not(:last-child) {
        border-bottom: 1px solid #f0f0f0;
    }

    .table-row:not(.table-header):hover {
        background: #fafafa;
    }

    .table-row div {
        flex: 1;
        text-align: center;
    }

    .table-row .amount {
        color: var(--usdt-color);
        font-weight: 600;
    }

    .table-header {
        font-weight: 700;
        color: #888;
        font-size: 0.85rem;
        letter-spacing: 0.03em;
        text-transform: uppercase;
        background: #f7f7f8;
    }

    .mobile-only {
        display: none;
    }

    .desktop-only {
        display: block;
    }

    @media (max-width: 768px) {
        section {
            padding: 1.8rem 1rem;
            border-radius: 16px;
        }

        h1 {
            font-size: 1.4rem;
        }

        .mobile-only {
            display: flex;
        }

        .desktop-only {
            display: none;
        }
    }

    :global(.spin svg) {
        color: var(--next-button-color);
        animation: spin 1s linear infinite;
    }
    @keyframes spin {
        to {
            transform: rotate(360deg);
        }
    }
</style>
