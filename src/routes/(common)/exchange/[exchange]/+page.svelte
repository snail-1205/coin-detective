<script lang="ts">
    import LinkCard from "$components/LinkCard.svelte";
    import { insertPlusBetween } from "$lib/utils";
    const { data } = $props();
    const exchange = data.exchange;

    const paybackInfos = insertPlusBetween(data.exchange.paybackInfos, "+");
</script>

<svelte:head>
    <title>Coin Detective Cashback Info</title>
    <meta name="description" content={exchange.name} />
</svelte:head>

<div class="main-container">
    <div class="info">
        <div class="info-text">
            <h3>{exchange.name}</h3>
            <p>
                Maker Fee (%) <span class="strike">{exchange.defaultRateMaker}%</span>
                <span class="rate-new">{exchange.rateMaker}%</span>
                <br />
                Taker Fee (%) <span class="strike">{exchange.defaultRateTaker}%</span>
                <span class="rate-new">{exchange.rateTaker}%</span>
            </p>
        </div>
    </div>

    <div class="payback-stack">
        {#each paybackInfos as info}
            {#if info === "+"}
                <div class="payback-plus">{info}</div>
            {:else}
                <div class="payback-item">{info}</div>
            {/if}
        {/each}
        <div class="payback-equals">=</div>
        <div class="payback-total">
            <strong>Up to 40% Cashback!</strong>
        </div>
    </div>

    <div class="linkcard-stack">
        <LinkCard title={`For New Sign-Ups`} buttonText={"Exchange Sign-Up Link"} logo={exchange.logo} linkUrl={exchange.linkUrl} />
    </div>
</div>

<style>
    .main-container {
        min-height: 60vh;
        min-width: 40vw;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 2rem;
        padding: 1rem;
        box-sizing: border-box;
        background: #fff;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.07);
    }

    .info {
        display: flex;
        align-items: center;
        gap: 1.5rem;
    }

    .info-text {
        margin-left: 1rem;
        flex-grow: 1;
    }

    .info-text h3 {
        margin: 0 0 0.2em 0;
        font-size: 1.6rem;
        color: #333;
    }

    .info-text p {
        margin: 0;
        font-size: 1rem;
        color: #555;
        line-height: 1.4;
    }

    .strike {
        text-decoration: line-through;
        color: #999;
        margin-right: 6px;
    }

    .rate-new {
        font-weight: bold;
        color: #2a9d8f;
    }

    .payback-stack {
        display: flex;
        align-items: center;
        gap: 1rem;
        justify-content: center;
        font-size: 1.1rem;
    }

    .payback-item {
        background: #eefcff;
        border-radius: 8px;
        padding: 0.7em 1.3em;
        font-weight: 500;
        color: #18809e;
        display: flex;
        flex-direction: column;
        align-items: center;
        min-width: 120px;
        transition: box-shadow 0.2s;
        box-shadow: 0 0 8px 0 #cdf1ffcc;
    }

    .payback-plus,
    .payback-equals {
        font-size: 2.2rem;
        font-weight: 700;
    }

    .payback-total {
        background: #82e1ab;
        border-radius: 10px;
        padding: 0.7em 1.3em;
        font-size: 1.15rem;
        box-shadow: 0 2px 8px 0 #c2e89a85;
    }

    .linkcard-stack {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    @media (max-width: 768px) {
        .payback-item {
            font-size: 1rem;
        }

        .payback-stack {
            flex-direction: column;
            gap: 0.1rem;
        }
    }
</style>
