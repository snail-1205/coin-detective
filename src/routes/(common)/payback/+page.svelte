<script lang="ts">
    import ExchangeCard from "$components/ExchangeCard.svelte";
    import { exchanges } from "$lib/exchanges";
</script>

<svelte:head>
    <title>Cashback Information</title>
    <meta name="description" content="Coin Detective cashback information by exchange." />
</svelte:head>

<div class="container">
    <div class="payback-info">
        <span class="eyebrow">Cashback Guide</span>
        <p>
            View the maximum <strong>fee cashback</strong> benefits by exchange at a glance.<br />
            Cashback is automatically credited after you sign up.
        </p>
    </div>

    <div class="exchange-section">
        {#each exchanges as ex}
            <ExchangeCard
                name={ex.name}
                logo={ex.logo}
                defaultRateMaker={ex.defaultRateMaker}
                rateMaker={ex.rateMaker}
                defaultRateTaker={ex.defaultRateTaker}
                rateTaker={ex.rateTaker}
                paybackRate={ex.paybackRate}
            />
        {/each}
    </div>
</div>

<style>
    .container {
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
    }

    .payback-info {
        width: 100%;
        box-sizing: border-box;
        max-width: 800px;
        margin: 0 0 2rem;
        background: linear-gradient(135deg, #ffffff 0%, #fef6ec 100%);
        border: 1px solid #f0e4d3;
        border-radius: 16px;
        padding: 1.4rem 1.6rem;
        box-shadow: 0 8px 24px rgba(240, 138, 14, 0.07);
    }

    .eyebrow {
        display: inline-block;
        font-size: 0.78rem;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--next-button-color);
        background: rgba(240, 138, 14, 0.1);
        padding: 0.3rem 0.7rem;
        border-radius: 999px;
        margin-bottom: 0.7rem;
    }

    .payback-info p {
        margin: 0;
        font-size: 1.08rem;
        line-height: 1.6;
        color: #333;
        font-weight: 500;
    }

    .payback-info strong {
        color: var(--next-button-color);
    }

    .exchange-section {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1.2rem;
    }

    @media (max-width: 900px) {
        .exchange-section {
            grid-template-columns: 1fr;
            gap: 0.9rem;
        }
    }

    @media (max-width: 480px) {
        .payback-info {
            padding: 1.1rem 1.2rem;
        }

        .payback-info p {
            font-size: 0.92rem;
        }
    }
</style>
