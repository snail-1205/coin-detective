<script lang="ts">
    import { userStore } from "$lib/stores/auth.js";
    import Icon from "@iconify/svelte";
    const { data } = $props();
</script>

<svelte:head>
    <title>Announcements</title>
    <meta name="description" content="Coin Detective announcements and updates." />
</svelte:head>

<div class="container">
    <div class="notice-header">
        <div>
            <span class="eyebrow">Announcements</span>
            <h1>Coin Detective Notice</h1>
        </div>
        {#if $userStore?.admin}
            <a href="/notice/new" class="write-btn">+ New Post</a>
        {/if}
    </div>

    <div class="notice-list">
        {#each data.notices as notice}
            <a href={`/notice/${notice.id}`} class="notice-item {notice.tag === '공지' ? 'pinned' : ''}">
                <div class="left">
                    <Icon icon={notice.tag === "공지" ? "mdi:alert-circle" : "mdi:bell-outline"} width="22" height="22" color={notice.tag === "공지" ? "var(--next-button-color)" : "#999"} />
                    <div class="title">{notice.title}</div>
                </div>
                <div class="date">{notice.createdAt}</div>
            </a>
        {/each}
    </div>
</div>

<style>
    .container {
        width: 100%;
        min-height: 60vh;
    }

    .notice-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.6rem;
        flex-wrap: wrap;
        gap: 1rem;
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
        font-size: 1.7rem;
        font-weight: 700;
        letter-spacing: -0.01em;
        margin: 0;
        text-align: left;
    }

    .notice-list {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.7rem;
    }

    a.notice-item {
        text-decoration: none;
        color: inherit;
        transition: transform 0.15s ease, box-shadow 0.2s ease, border-color 0.2s ease;
    }

    a.notice-item:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
        border-color: #f0d9b5;
    }

    .notice-item {
        background: #fff;
        border: 1px solid #ececec;
        padding: 1rem 1.25rem;
        border-radius: 12px;
        display: flex;
        gap: 1rem;
        width: 100%;
        box-sizing: border-box;
        justify-content: space-between;
        align-items: center;
        font-size: 1.05rem;
        cursor: pointer;
    }

    .notice-item.pinned {
        background: #fef6ec;
        border-color: #f0e4d3;
    }

    .left {
        display: flex;
        align-items: center;
        gap: 0.9rem;
        overflow: hidden;
        flex: 1;
        min-width: 0;
    }

    .title {
        font-weight: 600;
        color: #1c1c1c;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .date {
        color: #999;
        font-size: 0.88rem;
        white-space: nowrap;
        flex-shrink: 0;
    }

    .write-btn {
        flex-shrink: 0;
        font-size: 0.95rem;
        font-weight: 600;
        background-color: var(--next-button-color);
        color: white;
        padding: 0.6rem 1.2rem;
        border-radius: 999px;
        text-decoration: none;
        box-shadow: 0 6px 16px rgba(240, 138, 14, 0.25);
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    .write-btn:hover {
        background-color: #e57900;
        transform: translateY(-1px);
    }

    @media (max-width: 480px) {
        .notice-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.9rem;
        }

        h1 {
            font-size: 1.4rem;
        }

        .write-btn {
            width: 100%;
            text-align: center;
        }

        .notice-item {
            padding: 0.85rem 1rem;
            font-size: 0.95rem;
        }
    }
</style>
