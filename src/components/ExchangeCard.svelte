<script lang="ts">
    import ExchangeLogo from "./ExchangeLogo.svelte";

    const { name, logo, defaultRateMaker, rateMaker, defaultRateTaker, rateTaker, paybackRate } = $props();
</script>

<a href={`/exchange/${name}`} class="card-link">
    <div class="card">
        <div class="card-top">
            <div class="info">
                <ExchangeLogo {logo} {name} />
                <h3>{name}</h3>
            </div>
            <span class="cashback-badge">{paybackRate} Cashback</span>
        </div>

        <div class="fee-table">
            <div class="fee-row">
                <span class="fee-label">Maker Fee</span>
                <span class="fee-value">
                    <span class="strike">{defaultRateMaker}%</span>
                    <span class="arrow">→</span>
                    <span class="discounted">{rateMaker}%</span>
                </span>
            </div>
            <div class="fee-row">
                <span class="fee-label">Taker Fee</span>
                <span class="fee-value">
                    <span class="strike">{defaultRateTaker}%</span>
                    <span class="arrow">→</span>
                    <span class="discounted">{rateTaker}%</span>
                </span>
            </div>
        </div>

        <button>
            Start Earning Cashback
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8h9M8.5 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </button>
    </div>
</a>

<style>
    .card-link {
        text-decoration: none;
        color: inherit;
    }

    .card {
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 16px;
        padding: 1.4rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
        transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
    }

    .card:hover {
        transform: translateY(-3px);
        box-shadow: 0 12px 26px rgba(0, 0, 0, 0.08);
        border-color: #f0d9b5;
    }

    .card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.8rem;
    }

    .info {
        display: flex;
        align-items: center;
        gap: 14px;
        min-width: 0;
    }

    .info h3 {
        margin: 0;
        font-size: 1.15rem;
        font-weight: 700;
        color: #1c1c1c;
    }

    .cashback-badge {
        flex-shrink: 0;
        font-size: 0.85rem;
        font-weight: 700;
        color: var(--next-button-color);
        background: rgba(240, 138, 14, 0.1);
        padding: 0.35rem 0.75rem;
        border-radius: 999px;
        white-space: nowrap;
    }

    .fee-table {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        background: #fafafa;
        border-radius: 10px;
        padding: 0.8rem 1rem;
    }

    .fee-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 0.92rem;
    }

    .fee-label {
        color: #888;
        font-weight: 500;
    }

    .fee-value {
        display: flex;
        align-items: center;
        gap: 0.4rem;
    }

    .strike {
        text-decoration: line-through;
        color: #aaa;
    }

    .arrow {
        color: #ccc;
    }

    .discounted {
        font-weight: 700;
        color: #222;
    }

    button {
        width: 100%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        background-color: var(--next-button-color);
        border-radius: 999px;
        box-shadow: 0 6px 16px rgba(240, 138, 14, 0.25);
        box-sizing: border-box;
        transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
    }

    button svg {
        transition: transform 0.2s ease;
    }

    .card-link:hover button {
        background-color: #e57900;
        box-shadow: 0 10px 20px rgba(240, 138, 14, 0.32);
    }

    .card-link:hover button svg {
        transform: translateX(2px);
    }
</style>
