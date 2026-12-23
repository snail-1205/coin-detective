<script lang="ts">
    export let form;
</script>

<svelte:head>
    <title>Contact Us | Customer Support</title>
</svelte:head>

<div class="form-container">
    <span class="eyebrow">Support</span>
    <h1>Contact Us</h1>

    {#if form?.success}
        <p class="success">Your inquiry has been submitted successfully.</p>
    {/if}

    {#if form?.error}
        <p class="error">{form.error}</p>
    {/if}

    <form method="POST">
        <label class="field">
            <span class="field-label">Subject</span>
            <input id="title" name="title" required />
        </label>

        <label class="field">
            <span class="field-label">Message</span>
            <textarea id="message" name="message" rows="6" required></textarea>
        </label>

        <button type="submit">Submit Inquiry</button>
    </form>
</div>

<style>
    .form-container {
        width: 100%;
        max-width: 36rem;
        margin: 0 auto;
        padding: 2.2rem 2.2rem;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 16px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
        box-sizing: border-box;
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
        margin-bottom: 0.6rem;
    }

    h1 {
        font-size: 1.6rem;
        font-weight: 700;
        letter-spacing: -0.01em;
        margin: 0 0 1.4rem;
        text-align: left;
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 1.1rem;
    }

    .field {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
    }

    .field-label {
        font-size: 0.85rem;
        font-weight: 600;
        color: #888;
    }

    input,
    textarea {
        width: 100%;
        padding: 0.8rem 0.95rem;
        border: 1px solid #ddd;
        border-radius: 10px;
        font-size: 1rem;
        box-sizing: border-box;
        transition: border-color 0.2s ease;
    }

    input:focus,
    textarea:focus {
        outline: none;
        border-color: var(--next-button-color);
    }

    textarea {
        min-height: 12rem;
        resize: vertical;
    }

    button {
        align-self: flex-end;
        padding: 0.75rem 1.6rem;
        background: var(--next-button-color);
        color: #fff;
        font-weight: 600;
        font-size: 1rem;
        border: none;
        border-radius: 999px;
        cursor: pointer;
        box-shadow: 0 6px 16px rgba(240, 138, 14, 0.25);
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    button:hover {
        background: #e57900;
        transform: translateY(-1px);
    }

    .success {
        color: var(--usdt-color);
        background: rgba(90, 189, 125, 0.1);
        border: 1px solid rgba(90, 189, 125, 0.3);
        border-radius: 0.6rem;
        padding: 0.6rem 0.9rem;
        font-size: 0.92rem;
        margin-bottom: 1rem;
    }

    .error {
        color: #c0392b;
        background: #fdf1f2;
        border: 1px solid #f3c5cb;
        border-radius: 0.6rem;
        padding: 0.6rem 0.9rem;
        font-size: 0.92rem;
        margin-bottom: 1rem;
    }

    @media (max-width: 600px) {
        .form-container {
            padding: 1.4rem 1.2rem;
            border-radius: 12px;
        }

        button {
            width: 100%;
        }
    }
</style>
