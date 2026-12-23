<script lang="ts">
    const { data } = $props();
    const { inquiries } = $state(data);
</script>

<svelte:head>
    <title>My Inquiries | Customer Support</title>
</svelte:head>

<div class="container">
    <span class="eyebrow">Support</span>
    <h1>My Inquiries</h1>

    {#if inquiries.length === 0}
        <p class="empty">You haven’t submitted any inquiries yet.</p>
    {:else}
        <div class="inquiry-list">
            {#each inquiries as inquiry}
                <a class="inquiry-item" href={`/user/support/inquiry/${inquiry.id}`}>
                    <div class="inquiry-main">
                        <div class="inquiry-title">{inquiry.title}</div>
                        <div class="inquiry-meta">{inquiry.createdAt}</div>
                    </div>
                    <div class="inquiry-side">
                        <span class="status-badge" class:answered={inquiry.status === "답변완료" || inquiry.status === "answered"}>
                            {inquiry.status}
                        </span>
                        <span class="detail-arrow">→</span>
                    </div>
                </a>
            {/each}
        </div>
    {/if}
</div>

<style>
    .container {
        width: 100%;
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
        text-align: start;
        font-size: 1.6rem;
        font-weight: 700;
        letter-spacing: -0.01em;
        margin: 0 0 1.2rem;
    }

    .empty {
        color: #999;
        text-align: center;
        padding: 2rem 0;
    }

    .inquiry-list {
        display: flex;
        flex-direction: column;
        gap: 0.7rem;
    }

    a.inquiry-item {
        background-color: #fff;
        border: 1px solid #ececec;
        padding: 1rem 1.25rem;
        border-radius: 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        text-decoration: none;
        color: inherit;
        transition: transform 0.15s ease, box-shadow 0.2s ease, border-color 0.2s ease;
    }

    a.inquiry-item:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
        border-color: #f0d9b5;
    }

    .inquiry-main {
        min-width: 0;
    }

    .inquiry-title {
        font-weight: 600;
        color: #1c1c1c;
        margin-bottom: 0.3rem;
    }

    .inquiry-meta {
        color: #999;
        font-size: 0.88rem;
    }

    .inquiry-side {
        display: flex;
        align-items: center;
        gap: 0.7rem;
        flex-shrink: 0;
    }

    .status-badge {
        font-size: 0.8rem;
        font-weight: 700;
        color: #999;
        background: #f1f1f1;
        padding: 0.3rem 0.7rem;
        border-radius: 999px;
        white-space: nowrap;
    }

    .status-badge.answered {
        color: var(--usdt-color);
        background: rgba(90, 189, 125, 0.12);
    }

    .detail-arrow {
        color: var(--next-button-color);
        font-weight: 700;
    }

    @media (max-width: 600px) {
        .inquiry-meta {
            font-size: 0.82rem;
        }
    }
</style>
