<section class="payback-content">
    <div class="text-area">
        <span class="eyebrow">Coin Detective</span>
        <h2>Trading Fee <em>Cashback</em></h2>
        <p>
            Get <strong>up to 55%</strong> of your trading fees back.<br />
            When it’s time to get it back, make it count.
        </p>
        <a href="/payback" class="cta-button">
            Join Now
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.5 8h9M8.5 4l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </a>
    </div>
    <div class="image-area">
        <!-- svelte-ignore a11y_img_redundant_alt -->
        <img src="/payback-ad.png" alt="Payback Ad Image" />
    </div>
</section>

<style>
    section.payback-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        gap: 2.5rem;
        background: linear-gradient(135deg, #ffffff 0%, #fef6ec 100%);
        border: 1px solid #f0e4d3;
        border-radius: 18px;
        padding: 2.6rem 3rem;
        box-shadow: 0 8px 28px rgba(240, 138, 14, 0.08);
    }

    .text-area {
        flex: 1;
        min-width: 0;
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
        margin-bottom: 0.9rem;
    }

    .text-area h2 {
        font-size: 2.2rem;
        font-weight: 700;
        line-height: 1.25;
        letter-spacing: -0.01em;
        margin: 0 0 0.9rem;
        color: #1c1c1c;
    }

    .text-area h2 em {
        font-style: normal;
        color: var(--next-button-color);
    }

    .text-area p {
        font-size: 1.05rem;
        line-height: 1.6;
        margin-bottom: 1.8rem;
        color: #5a5a5a;
    }

    .cta-button {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        background-color: var(--next-button-color);
        color: #fff;
        padding: 0.8rem 1.6rem;
        border-radius: 999px;
        text-decoration: none;
        font-size: 1rem;
        font-weight: 600;
        box-shadow: 0 6px 16px rgba(240, 138, 14, 0.28);
        box-sizing: border-box;
        transition: background-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
    }

    .cta-button svg {
        transition: transform 0.25s ease;
    }

    .cta-button:hover {
        background-color: #e57900;
        transform: translateY(-2px);
        box-shadow: 0 10px 22px rgba(240, 138, 14, 0.35);
    }

    .cta-button:hover svg {
        transform: translateX(2px);
    }

    .image-area {
        flex-shrink: 0;
        max-width: 280px;
    }

    .image-area img {
        width: 100%;
        height: auto;
        object-fit: contain;
        border-radius: 14px;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
    }

    @media (max-width: 768px) {
        section.payback-content {
            flex-direction: column;
            text-align: center;
            padding: 2rem 1.4rem;
            border-radius: 16px;
        }

        .image-area {
            max-width: 220px;
        }

        .text-area h2 {
            font-size: 1.6rem;
        }

        .cta-button {
            width: 100%;
            justify-content: center;
        }
    }
</style>
