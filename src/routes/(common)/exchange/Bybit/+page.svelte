<script lang="ts">
    import Icon from "@iconify/svelte";

    let newModalOpen = $state(false);
    let prevModalOpen = $state(false);
</script>

<svelte:head>
    <title>Coin Detective Cashback Info</title>
    <meta name="description" content="Bybit" />
</svelte:head>

<div class="main-container">
    <img src="/bybit-new.png" alt="Bybit new" />

    <p>
        Maker Fee (%) <span class="strike">0.02%</span>
        <span class="rate-new">0.012%</span>
        <br />
        Taker Fee (%) <span class="strike">0.055%</span>
        <span class="rate-new">0.033%</span>
    </p>

    <div class="row">
        <Icon icon="ri:refund-2-line" class="icon" width="32" height="32" color="#2b9800" />
        <p>Cashback Rate<br /><span class="rate-new">40%</span></p>
    </div>

    <p class="title">New to Bybit?</p>
    <p>
        If you haven’t used Bybit before, you can create a cashback-eligible account using Coin Detective’s dedicated sign-up link.<br />
        To create a new account, click <strong>I’m New</strong> below.
    </p>

    <p class="title">Already a Bybit user?</p>
    <p>
        Even if you signed up with a different referral, your Bybit account may still be eligible for cashback. This process typically takes about 5 minutes.<br />
        If you already have a Bybit account, click <strong>I’m an Existing User</strong> below.
    </p>

    <div class="button-row">
        <button
            style="background-color: var(--next-button-color);"
            onclick={() => {
                newModalOpen = true;
            }}
        >
            I’m New
        </button>

        <button
            onclick={() => {
                prevModalOpen = true;
            }}
        >
            I’m an Existing User
        </button>
    </div>
</div>
{#if newModalOpen}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="modal-overlay" onclick={() => (newModalOpen = false)}></div>
    <div class="modal">
        <button class="icon-button" onclick={() => (newModalOpen = false)}>
            <Icon icon="material-symbols:close" />
        </button>

        <p>
            New users can create an account<br />
            using the link below.
        </p>

        <a href="https://www.bybit.com">
            <button class="modal-button">
                <div class="modal-row">
                    <p>Bybit Sign-Up Link for New Users</p>
                    <Icon icon="material-symbols:link" class="icon" width="32" height="32" color="#444" />
                </div>
            </button>
        </a>
    </div>
{/if}

{#if prevModalOpen}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="modal-overlay" onclick={() => (prevModalOpen = false)}></div>
    <div class="modal">
        <button class="icon-button" onclick={() => (prevModalOpen = false)}>
            <Icon icon="material-symbols:close" />
        </button>

        <p>
            Existing users can change their referral<br />
            through customer support.
        </p>
    </div>
{/if}

<style>
    a {
        text-decoration: none;
        color: inherit;
    }

    .subtext {
        text-align: start;
        font-size: 0.8rem;
        color: #808080;
    }

    .icon-button {
        position: fixed;
        right: 0;
        top: 0;
        margin: 1rem;
        border: 0;
        color: black;
        background: transparent;
        padding: 0;
    }

    .modal-overlay {
        position: fixed;
        z-index: 40;
        left: 0;
        top: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.5);
        transition: background 0.2s;
    }

    .modal {
        position: fixed;
        z-index: 50;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #fff;
        border-radius: 8px;
        box-shadow: 0 4px 32px rgba(0, 0, 0, 0.12);
        padding: 2rem 1.5rem;
        min-width: 300px;
    }

    .modal-button {
        width: 100%;
        margin-top: 1.5rem;
        padding: 0.6rem;
        font-weight: 100;
        background-color: #dadada;
        color: #444;
    }

    .modal-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .main-container {
        min-height: 60vh;
        min-width: 40vw;
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: 1rem;
        box-sizing: border-box;
        background: #fff;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.07);
    }

    .main-container button {
        width: 100%;
    }

    button {
        flex: 1;
        margin: 0.2rem;
    }

    .title {
        font-size: 1.4rem;
    }

    p {
        margin: 0 1rem;
    }

    .button-row,
    .row {
        display: flex;
        align-items: center;
        margin-left: 1rem;
    }

    .row p {
        font-size: 1rem;
        margin: 0 0 0 1rem;
        font-weight: normal;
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

    @media (max-width: 768px) {
        .button-row {
            flex-direction: column;
        }

        .modal {
            font-size: 0.9rem;
        }
    }
</style>
