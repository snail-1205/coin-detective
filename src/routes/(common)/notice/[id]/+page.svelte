<script lang="ts">
    import { goto } from "$app/navigation";
    import { userStore } from "$lib/stores/auth.js";

    const { data } = $props();

    function editNotice() {
        goto(`/notice/${data.notice.id}/edit`);
    }

    async function deleteNotice() {
        const res = await fetch(`/api/admin/notice/${data.notice.id}`, {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
        });

        const { success } = await res.json();
        if (success) {
            alert("Deletion completed.");
            goto(`/notice`);
        }
    }
</script>

<svelte:head>
    <title>{data.notice.title.substring(0, 50)}</title>
    <meta name="description" content={data.notice.content.substring(0, 150)} />
</svelte:head>

<div class="notice-detail">
    <div class="header">
        <div class="title-date">
            <div class="title">{data.notice.title}</div>
            <div class="date">{data.notice.createdAt}</div>
        </div>

        {#if $userStore?.admin}
            <div class="actions">
                <button class="action edit" onclick={editNotice}>Edit</button>
                <button class="action delete" onclick={deleteNotice}>Delete</button>
            </div>
        {/if}
    </div>

    <div class="content">
        {data.notice.content}
    </div>
</div>

<style>
    .notice-detail {
        width: 100%;
        max-width: 48rem;
        margin: 0 auto;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 16px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
        padding: 2rem 2.2rem;
        box-sizing: border-box;
    }

    .header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 1rem;
        border-bottom: 1px solid #eee;
        padding-bottom: 1.4rem;
        margin-bottom: 1.4rem;
    }

    .title-date {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
    }

    .title {
        font-size: 1.5rem;
        font-weight: 700;
        letter-spacing: -0.01em;
        color: #1c1c1c;
    }

    .date {
        color: #999;
        font-size: 0.88rem;
        white-space: nowrap;
    }

    .actions {
        display: flex;
        gap: 0.5rem;
        flex-shrink: 0;
    }

    button.action {
        padding: 0.5rem 1rem;
        font-size: 0.88rem;
        font-weight: 600;
        border-radius: 999px;
        border: none;
        cursor: pointer;
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    .edit {
        background-color: var(--next-button-color);
        color: white;
    }

    .edit:hover {
        background-color: #e57900;
        transform: translateY(-1px);
    }

    .delete {
        background-color: #fff;
        color: #dc3545;
        border: 1px solid #f3c5cb;
    }

    .delete:hover {
        background-color: #fdf1f2;
    }

    .content {
        white-space: pre-line;
        line-height: 1.7;
        font-size: 1.02rem;
        color: #333;
    }

    @media (max-width: 480px) {
        .notice-detail {
            padding: 1.4rem 1.2rem;
            border-radius: 12px;
        }

        .header {
            flex-direction: column;
            align-items: flex-start;
        }

        .actions {
            margin-top: 0.4rem;
        }
    }
</style>
