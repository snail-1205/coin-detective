<script lang="ts">
    import { userStore } from "$lib/stores/auth";
    import ModalExchange from "$components/user/ModalExchange.svelte";
    import UserExchangeCard from "$components/user/UserExchangeCard.svelte";
    import PaybackTraceSection from "$components/user/PaybackTraceSection.svelte";
    import { goto } from "$app/navigation";
    import { page } from "$app/state";

    const { data } = $props();

    let showModal = $state(false);
    let exchangeList = $state(data.exchanges);
    let paybacks = $state(data.userPayback);

    function handleSubmitted() {
        showModal = false;
        alert("Submission completed.");
    }

    async function fetchExchangeRequests() {
        try {
            const exchangeResponse = await fetch("/api/get-user-exchanges", {
                credentials: "include",
            });

            if (exchangeResponse.ok) {
                const data = await exchangeResponse.json();

                if (data.success) {
                    exchangeList = data.data;
                }
            }

            const paybackResponse = await fetch("/api/get-user-payback", {
                credentials: "include",
            });

            const data = await paybackResponse.json();

            paybacks = data.data;
        } catch (err) {
            console.error("Couldn’t load the application list:", err);
        }
    }
</script>

<svelte:head>
    <title>Coin Detective | Earn Up to 55% Cashback</title>
    <meta name="description" content="Maximize your returns with Coin Detective. Earn up to 55% cashback on your trades." />
</svelte:head>

<div class="container">
    <section class="info-container my-info">
        <span class="eyebrow">My Page</span>
        <h2>{data.userInfo.nickname}</h2>

        <div class="user-info">
            <div class="row">
                <span class="label">Email</span>
                <span class="value">{$userStore?.email}</span>
            </div>
            <div class="row">
                <span class="label">Total Payback</span>
                <span class="value highlight">{(+data.userInfo.totalPayback).toFixed(3)} USDT</span>
            </div>
            <div class="row">
                <span class="label">Remaining Payback</span>
                <span class="value highlight">{(+data.userInfo.remainPayback).toFixed(3)} USDT</span>
            </div>
            <div class="row">
                <span class="label">Yesterday Payback</span>
                <span class="value highlight">{(+data.userInfo.yesterdayPayback).toFixed(3)} USDT</span>
            </div>
        </div>

        <button class="add-exchange-button" onclick={() => (showModal = true)}>거래소 추가</button>
    </section>
    <section class="info-container exchange-list">
        <span class="eyebrow">Exchanges</span>
        <h2>Exchange List</h2>
        <div class="exchange-cards">
            {#each exchangeList as exchange}
                <UserExchangeCard {exchange} />
            {/each}
        </div>
    </section>
    <section class="info-container">
        <span class="eyebrow">History</span>
        <h2>Payback History</h2>
        <PaybackTraceSection {paybacks} />
    </section>

    <section class="info-container">
        <span class="eyebrow">Settings</span>
        <h2>Account Settings</h2>
        <button
            class="secondary-button"
            onclick={() => {
                goto(`/user/change-pw?from=${page.url.pathname}`);
            }}>Change password</button
        >
    </section>
</div>
{#if showModal}
    <ModalExchange load={fetchExchangeRequests} on:close={() => (showModal = false)} on:submitted={handleSubmitted} />
{/if}

<style>
    .container {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        width: 100%;
    }

    .info-container {
        flex-grow: 1;
        width: 100%;
        margin: 0;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 16px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
        padding: 1.8rem 2rem;
        text-align: center;
        display: flex;
        flex-direction: column;
        gap: 20px;
        box-sizing: border-box;
    }

    .exchange-list {
        max-height: 60vh;
        overflow-y: auto;
        min-height: 0;
    }

    .exchange-cards {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    @media (max-width: 768px) {
        .exchange-list {
            max-height: none;
        }

        .exchange-cards {
            flex-direction: row;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            padding-bottom: 0.4rem;
            margin: 0 -0.2rem;
            padding-left: 0.2rem;
            padding-right: 0.2rem;
        }

        .exchange-cards :global(.card) {
            flex: 0 0 85%;
            scroll-snap-align: start;
        }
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
        margin: 0 auto -0.6rem;
    }

    h2 {
        font-size: 1.4rem;
        font-weight: 700;
        letter-spacing: -0.01em;
        color: #1c1c1c;
        margin: 0 auto;
    }

    .user-info {
        display: flex;
        flex-direction: column;
        background: #fafafa;
        border-radius: 10px;
        padding: 0.4rem 1.2rem;
    }

    .row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.7rem 0;
    }

    .row:not(:last-child) {
        border-bottom: 1px solid #eee;
    }

    .label {
        font-size: 0.95rem;
        color: #888;
        font-weight: 500;
    }

    .value {
        font-size: 1rem;
        font-weight: 600;
        color: #222;
    }

    .highlight {
        color: var(--usdt-color);
    }

    .add-exchange-button {
        align-self: center;
        padding: 0.8rem 1.6rem;
        font-size: 1rem;
        font-weight: 600;
        background-color: var(--next-button-color);
        color: #fff;
        border: none;
        border-radius: 999px;
        cursor: pointer;
        box-shadow: 0 6px 16px rgba(240, 138, 14, 0.25);
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    .add-exchange-button:hover {
        background-color: #e57900;
        transform: translateY(-1px);
    }

    .secondary-button {
        align-self: center;
        padding: 0.7rem 1.4rem;
        font-size: 0.95rem;
        font-weight: 600;
        background: #fff;
        color: #444;
        border: 1px solid #ddd;
        border-radius: 999px;
        cursor: pointer;
        transition: border-color 0.2s ease, color 0.2s ease;
    }

    .secondary-button:hover {
        border-color: var(--next-button-color);
        color: var(--next-button-color);
    }

    @media (max-width: 768px) {
        .info-container {
            padding: 1.4rem 1.2rem;
        }
    }
</style>
