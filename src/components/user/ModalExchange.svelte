<script lang="ts">
    import { createEventDispatcher } from "svelte";

    const dispatch = createEventDispatcher();

    const { load }: { load: () => void } = $props();

    let selectedExchange = $state("");
    let uid: string = $state("");
    let submitting = $state(false);
    let errorMsg = $state("");

    const exchanges = ["Bybit", "OKX", "BingX", "Bitget"];

    async function handleSubmit() {
        if (!selectedExchange || !uid) {
            errorMsg = "Please fill in all fields.";
            return;
        }

        submitting = true;
        errorMsg = "";

        const res = await fetch("/api/exchange-request", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ exchange: selectedExchange, uid }),
        });

        const data = await res.json();

        if (data.success) {
            dispatch("submitted");
            load();
        } else {
            errorMsg = "An application for this exchange already exists or the request is invalid. Please contact the administrator.";
        }

        submitting = false;
    }

    function close() {
        dispatch("close");
    }
</script>

<div class="modal-overlay">
    <div class="modal">
        <button class="close-button" onclick={close}>×</button>

        <h2>Payback (Partner) Registration Application</h2>

        <div class="exchange-buttons">
            {#each exchanges as exchange}
                <button class:active={exchange === selectedExchange} onclick={() => (selectedExchange = exchange)}>
                    {exchange}
                </button>
            {/each}
        </div>

        <input type="text" placeholder="Please enter your UID." bind:value={uid} />

        {#if errorMsg}
            <div class="error">{errorMsg}</div>
        {/if}

        <button class="submit-button" onclick={handleSubmit} disabled={submitting}>
            {submitting ? "Submitting..." : "Submit"}
        </button>
    </div>
</div>

<style>
    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 999;
    }

    .modal {
        background: white;
        padding: 2rem;
        border-radius: 12px;
        width: 90%;
        max-width: 420px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        animation: fadeIn 0.2s ease-in-out;
    }

    .close-button {
        position: absolute;
        top: 12px;
        right: 12px;
        border: none;
        background: none;
        font-size: 1.5rem;
        cursor: pointer;
    }

    h2 {
        margin: 0;
        font-size: 1.3rem;
        text-align: center;
    }

    .exchange-buttons {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 8px;
        margin-top: 0.5rem;
    }

    .exchange-buttons button {
        padding: 0.5rem;
        font-size: 0.9rem;
        border: 1px solid #ccc;
        border-radius: 6px;
        cursor: pointer;
        background: rgb(10, 10, 10);
        transition:
            background 0.2s,
            border-color 0.2s;
    }

    .exchange-buttons button.active {
        background: #ffdc81;
        border-color: #ffb800;
    }

    input {
        padding: 0.6rem;
        font-size: 1rem;
        border: 1px solid #ccc;
        border-radius: 6px;
        width: 100%;
        box-sizing: border-box;
    }

    .error {
        color: red;
        font-size: 0.9rem;
        text-align: center;
    }

    .submit-button {
        padding: 0.7rem;
        background: #000;
        color: white;
        font-size: 1rem;
        border: none;
        border-radius: 8px;
        cursor: pointer;
    }

    .submit-button:disabled {
        background: #888;
        cursor: not-allowed;
    }

    @keyframes fadeIn {
        from {
            transform: scale(0.96);
            opacity: 0;
        }
        to {
            transform: scale(1);
            opacity: 1;
        }
    }
</style>
