<script lang="ts">
    export let onSubmit = () => {};
    export let code = "";
    export let showModal = false;

    let timer = 600;
    let intervalId: ReturnType<typeof setInterval>;

    $: codeValid = code.length === 6 && /^\d{6}$/.test(code);
    $: codeMessage = code.length === 0 ? "" : codeValid ? "" : "Invalid verification code.";

    $: timerText = `${Math.floor(timer / 60)}:${(timer % 60).toString().padStart(2, "0")}`;

    $: if (showModal) {
        clearInterval(intervalId);
        intervalId = setInterval(() => {
            if (timer > 0) {
                timer -= 1;
            } else {
                clearInterval(intervalId);
            }
        }, 1000);
    } else {
        clearInterval(intervalId);
    }

    import { onDestroy } from "svelte";
    onDestroy(() => clearInterval(intervalId));
</script>

{#if showModal}
    <div class="modal-backdrop" on:click={() => (showModal = false)}></div>

    <div class="modal">
        <button class="close-btn" aria-label="닫기" on:click={() => (showModal = false)}>×</button>
        <h2>
            Please enter the 6-digit verification code<br />
            sent to your email.
        </h2>
        <input class="code-input {code.length > 0 && !codeValid ? 'invalid' : ''}" type="text" maxlength="6" placeholder="Enter the verification code" bind:value={code} />
        <div class="code-check-message">
            {codeMessage}
        </div>
        <div class="timer-row">
            <span class="timer">{timerText}</span>
        </div>
        <div class="resend-row">
            <span class="resend-icon">🔔</span>
            <div>
                <span class="resend-text">Didn’t receive the verification code?</span>
                <button class="resend-btn" type="button">Resend Code</button>
            </div>
        </div>

        <button class="confirm-btn {code.length > 0 && !codeValid ? 'invalid-btn' : ''}" type="button" on:click={onSubmit} disabled={!codeValid}> Confirm </button>
    </div>
{/if}

<style>
    .code-input.invalid {
        border: 1.5px solid #ffbdbd;
        background: #fff6f6;
        color: #e53935;
    }
    .code-check-message {
        color: #e53935;
        font-size: 0.97em;
        margin-top: -0.7em;
        margin-bottom: 0.3em;
        text-align: left;
        min-height: 1.3em;
        padding-left: 0.2em;
    }
    .confirm-btn {
        width: 100%;
        padding: 0.95rem 0;
        background: #ffd600;
        color: #222;
        font-weight: bold;
        font-size: 1.08rem;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        margin-top: 0.5rem;
        transition:
            background 0.2s,
            color 0.2s;
    }
    .confirm-btn:disabled,
    .confirm-btn.invalid-btn {
        background: #ffeaea;
        color: #e53935 !important;
        cursor: not-allowed;
        border: 1px solid #ffbdbd;
    }
    .modal-backdrop {
        position: fixed;
        left: 0;
        top: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.18);
        z-index: 1000;
    }
    .modal {
        position: fixed;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        background: #fff;
        border-radius: 20px;
        box-shadow: 0 4px 24px #0001;
        min-width: 340px;
        max-width: 94vw;
        width: 370px;
        padding: 2.2rem 1.5rem 1.6rem 1.5rem;
        z-index: 1001;
        text-align: center;
    }
    .close-btn {
        position: absolute;
        right: 1.2rem;
        top: 1.2rem;
        background: none;
        border: none;
        font-size: 1.7rem;
        color: #333;
        cursor: pointer;
    }
    h2 {
        font-size: 1.18rem;
        font-weight: bold;
        margin-bottom: 1.2rem;
        line-height: 1.5;
    }
    .code-input {
        width: 80%;
        padding: 0.95rem 1rem;
        font-size: 1.07rem;
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        background: #f9f9f9;
        margin-bottom: 0.7rem;
        text-align: center;
        letter-spacing: 0.2em;
    }
    .timer-row {
        text-align: right;
        margin-bottom: 0.5rem;
    }
    .timer {
        font-size: 1.1em;
        color: #888;
        font-weight: bold;
    }
    .resend-row {
        display: flex;
        align-items: center;
        background: #fffbe8;
        border-radius: 9px;
        padding: 0.7em 1em;
        margin-bottom: 1.2em;
        font-size: 0.97em;
        color: #444;
        gap: 0.4em;
        justify-content: flex-start;
    }
    .resend-icon {
        font-size: 1.15em;
        margin-right: 0.2em;
    }
    .resend-text {
        margin-right: 0.5em;
    }
    .resend-btn {
        background: none;
        border: none;
        color: #dcc033;
        cursor: pointer;
        padding: 0;
        font-size: 1em;
        text-decoration: none;
    }
    .confirm-btn {
        width: 100%;
        padding: 0.95rem 0;
        background: #ffd600;
        color: #222;
        font-weight: bold;
        font-size: 1.08rem;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        margin-top: 0.5rem;
        transition: background 0.2s;
    }
    .confirm-btn:hover {
        background: #ffe066;
    }
    @media (max-width: 480px) {
        .modal {
            min-width: 0;
            width: 98vw;
            padding: 1.2rem 0.7rem 1.2rem 0.7rem;
        }
    }
</style>
