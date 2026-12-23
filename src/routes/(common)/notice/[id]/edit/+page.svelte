<script lang="ts">
    import { goto } from "$app/navigation";

    const { data } = $props();

    let title = $state(data.notice.title);
    let content = $state(data.notice.content);
    let loading = $state(false);
    let error = $state("");

    async function submit(event: Event) {
        event.preventDefault();
        loading = true;
        const res = await fetch(`/api/admin/notice/${data.notice.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, content }),
        });

        if (res.ok) {
            goto(`/notice/${data.notice.id}`);
        } else {
            const result = await res.json();
            error = result.message || "Save Failed";
        }
        loading = false;
    }
</script>

<div class="page">
    <form onsubmit={submit}>
        <span class="eyebrow">Admin</span>
        <h2>Edit Notice</h2>

        <label class="field">
            <span class="field-label">Title</span>
            <input bind:value={title} placeholder="Title" required />
        </label>

        <label class="field">
            <span class="field-label">Content</span>
            <textarea rows="10" bind:value={content} placeholder="Content" required></textarea>
        </label>

        {#if error}
            <div class="error">{error}</div>
        {/if}

        <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save"}
        </button>
    </form>
</div>

<style>
    .page {
        width: 100%;
        display: flex;
        justify-content: center;
    }

    form {
        width: 100%;
        max-width: 600px;
        margin: 1rem 0;
        display: flex;
        flex-direction: column;
        gap: 1.1rem;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 16px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
        padding: 2rem 2.2rem;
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
        width: fit-content;
    }

    h2 {
        text-align: left;
        font-size: 1.5rem;
        font-weight: 700;
        letter-spacing: -0.01em;
        margin: 0;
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
        padding: 0.75rem 0.9rem;
        border: 1px solid #ddd;
        border-radius: 0.6rem;
        font-size: 1rem;
        width: 100%;
        box-sizing: border-box;
        transition: border-color 0.2s ease;
    }

    input:focus,
    textarea:focus {
        outline: none;
        border-color: var(--next-button-color);
    }

    button {
        align-self: flex-end;
        padding: 0.7rem 1.6rem;
        background-color: var(--next-button-color);
        color: white;
        border: none;
        border-radius: 999px;
        font-size: 1rem;
        font-weight: 600;
        box-shadow: 0 6px 16px rgba(240, 138, 14, 0.25);
        cursor: pointer;
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    button:hover:not(:disabled) {
        background-color: #e57900;
        transform: translateY(-1px);
    }

    button:disabled {
        background-color: #ccc;
        box-shadow: none;
        cursor: not-allowed;
    }

    .error {
        color: #c0392b;
        background: #fdf1f2;
        border: 1px solid #f3c5cb;
        border-radius: 0.6rem;
        padding: 0.6rem 0.9rem;
        font-size: 0.9rem;
    }

    @media (max-width: 480px) {
        form {
            padding: 1.4rem 1.2rem;
            border-radius: 12px;
        }

        button {
            width: 100%;
        }
    }
</style>
