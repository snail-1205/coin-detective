<script lang="ts">
    import Icon from "@iconify/svelte";
</script>

<div class="container">
    <span class="eyebrow">Help Center</span>
    <h1>Customer Support</h1>

    <div class="box-grid">
        <section class="box">
            <Icon icon="mdi:message-question-outline" width="32" height="32" color="var(--next-button-color)" />
            <h2>Contact Us</h2>
            <p>If you have any questions or issues, feel free to contact us anytime.</p>
            <a href="/user/support/inquiry" class="box-link">Go to Inquiry</a>
        </section>

        <section class="box">
            <Icon icon="mdi:clipboard-text-clock-outline" width="32" height="32" color="var(--next-button-color)" />
            <h2>My Inquiries</h2>
            <p>View the inquiries you’ve submitted so far.</p>
            <a href="/user/support/my" class="box-link">View My Inquiries</a>
        </section>
    </div>
</div>

<style>
    .container {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.6rem;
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
    }

    h1 {
        font-size: 1.8rem;
        font-weight: 700;
        letter-spacing: -0.01em;
        margin-bottom: 1.4rem;
        text-align: center;
    }

    .box-grid {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1.2rem;
    }

    .box {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 0.5rem;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 16px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
        padding: 2rem 1.6rem;
        transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
    }

    .box:hover {
        transform: translateY(-3px);
        box-shadow: 0 12px 28px rgba(0, 0, 0, 0.07);
        border-color: #f0d9b5;
    }

    .box p {
        overflow-wrap: break-word;
        word-break: keep-all;
        color: #888;
        font-size: 0.95rem;
        margin: 0;
    }

    .box h2 {
        font-size: 1.2rem;
        font-weight: 700;
        color: #1c1c1c;
        margin: 0;
    }

    .box-link {
        display: inline-block;
        margin-top: auto;
        padding: 0.6rem 1.3rem;
        background: var(--next-button-color);
        color: #fff;
        font-weight: 600;
        font-size: 0.92rem;
        border-radius: 999px;
        text-decoration: none;
        box-shadow: 0 6px 16px rgba(240, 138, 14, 0.25);
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    .box-link:hover {
        background: #e57900;
        transform: translateY(-1px);
    }

    @media (max-width: 768px) {
        .box-grid {
            grid-template-columns: 1fr;
        }
    }
</style>
