<script lang="ts">
    const { linkUrl = "", title = "", buttonText = "", logo = "/" } = $props();
</script>

<div class="link-card">
    <div class="info">
        <span class="title">{title}</span>
        <a href={linkUrl} target="_blank" rel="noopener noreferrer">
            <button class="go-button">{buttonText}</button>
        </a>
    </div>
</div>

<style>
    .link-card {
        display: flex;
        align-items: center;
        gap: 1rem;
        background: var(--color-bg-main);
        border-radius: 12px;
        box-shadow: 0 2px 12px #c8e7fe33;
        padding: 1.4em 2em;
        margin-bottom: 1em;
        max-width: 540px;
        min-width: 90%;
        box-sizing: border-box;
    }
    .info {
        flex: 1 1 auto;
        display: flex;
        justify-content: space-between;
        align-items: center;

        flex-direction: row;
        gap: 1.5em;
    }
    .title {
        font-size: 1.3rem;
        font-weight: 600;
        color: #333;
        margin: 0;
    }
    .go-button {
        background: #3873ff;
        color: #fff;
        border: none;
        border-radius: 7px;
        padding: 0.6em 1.45em;
        font-weight: 700;
        font-size: 1rem;
        cursor: pointer;
        transition: background 0.14s;
    }
    .go-button:hover {
        background: #0946b6;
    }

    @media (max-width: 768px) {
        .info {
            flex-direction: column;
        }

        .go-button {
            padding: 0.6em 0.8em;
        }
    }
</style>
