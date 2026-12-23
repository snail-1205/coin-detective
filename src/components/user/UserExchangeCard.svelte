<script lang="ts">
    const { exchange } = $props();
</script>

<div class="card">
    <div class="card-top">
        <div class="title-row">
            <h3 class="exchange-name">{exchange.exchangeName}</h3>
            <span class="status-badge" class:verified={exchange.status == "verified"}>
                {exchange.status == "verified" ? "Verified" : "Pending"}
            </span>
        </div>
        <div class="uid-row">
            <span class="label">UID</span>
            <span class="value">{exchange.uid}</span>
        </div>

        {#if exchange.status == "verified"}
            <div class="cashback-summary">
                <div class="row">
                    <span class="label">Yesterday’s Cashback</span>
                    <span class="value highlight">{exchange.yesterdayPayback} USDT</span>
                </div>
                <div class="row">
                    <span class="label">Remaining Cashback</span>
                    <span class="value highlight">{exchange.remainPayback} USDT</span>
                </div>
                <div class="row">
                    <span class="label">Total Cashback</span>
                    <span class="value highlight">{exchange.totalPayback} USDT</span>
                </div>
            </div>
        {:else}
            <div class="not-verified">
                Exchange verification has <b>not been completed yet.</b><br />
                Please wait until registration and verification<br />
                are confirmed.
            </div>
        {/if}
    </div>

    <div class="notice">
        When the remaining cashback reaches 10 USDT or more,<br />
        cashback is automatically credited every day at 10:00 PM.
    </div>
</div>

<style>
    .card {
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 14px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
        padding: 1.4rem 1.6rem;
        display: flex;
        flex-direction: column;
        gap: 1.2rem;
    }

    .card-top {
        display: flex;
        flex-direction: column;
        gap: 0.8rem;
    }

    .title-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }

    .exchange-name {
        text-align: start;
        margin: 0;
        font-size: 1.3rem;
        font-weight: 700;
        color: #1c1c1c;
    }

    .status-badge {
        flex-shrink: 0;
        font-size: 0.8rem;
        font-weight: 700;
        color: #999;
        background: #f1f1f1;
        padding: 0.3rem 0.7rem;
        border-radius: 999px;
        white-space: nowrap;
    }

    .status-badge.verified {
        color: var(--usdt-color);
        background: rgba(90, 189, 125, 0.12);
    }

    .uid-row {
        display: flex;
        justify-content: space-between;
        font-size: 0.95rem;
    }

    .cashback-summary {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
        background: #fafafa;
        border-radius: 10px;
        padding: 0.3rem 1rem;
    }

    .row {
        display: flex;
        justify-content: space-between;
        padding: 0.6rem 0;
    }

    .row:not(:last-child) {
        border-bottom: 1px solid #eee;
    }

    .label {
        color: #888;
        font-size: 0.92rem;
        font-weight: 500;
    }

    .value {
        font-weight: 600;
        color: #222;
        font-size: 0.95rem;
    }

    .notice {
        font-size: 0.88rem;
        color: #999;
        line-height: 1.6;
        border-top: 1px solid #eee;
        padding-top: 1rem;
    }

    .not-verified {
        font-size: 0.98rem;
        color: #c0392b;
        font-weight: 600;
        background: #fdf1f2;
        border: 1px solid #f3c5cb;
        padding: 1rem;
        border-radius: 10px;
        text-align: center;
        width: 100%;
        box-sizing: border-box;
        line-height: 1.5;
    }

    .highlight {
        color: var(--usdt-color);
    }
</style>
