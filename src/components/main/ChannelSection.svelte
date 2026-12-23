<section class="payback-content">
    <div class="text-area">
        <h2>Coin Detective Payback</h2>
        <p><strong>Up to 55% Payback</strong> opportunity. When it’s time to get it back, make it count.</p>
        <a href="/payback" class="cta-button">Join Now</a>
    </div>
    <div class="image-area">
        <!-- svelte-ignore a11y_img_redundant_alt -->
        <img src="/payback-ad.png" alt="Cashback Promotion Image" />
    </div>
</section>

<style>
    .payback-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        gap: 2rem;
    }

    .text-area {
        flex: 1;
    }

    .text-area h2 {
        font-size: 2rem;
        margin-bottom: 0.8rem;
        color: #222;
    }

    .text-area p {
        font-size: 1.1rem;
        margin-bottom: 1.5rem;
        color: #444;
    }

    .cta-button {
        background-color: var(--next-button-color);
        color: #fff;
        padding: 0.75rem 1.5rem;
        border-radius: 8px;
        text-decoration: none;
        font-size: 1rem;
        transition: background-color 0.3s ease;
    }

    .cta-button:hover {
        background-color: #e57900;
    }

    .image-area {
        flex-shrink: 0;
        max-width: 320px;
    }

    .image-area img {
        width: 100%;
        height: auto;
        object-fit: contain;
        border-radius: 12px;
    }

    @media (max-width: 768px) {
        .payback-content {
            flex-direction: column;
            text-align: center;
        }

        .image-area {
            max-width: 100%;
        }

        .text-area h2 {
            font-size: 1.6rem;
        }

        .cta-button {
            width: 100%;
        }
    }
</style>
