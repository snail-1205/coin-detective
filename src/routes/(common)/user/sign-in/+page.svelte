<script lang="ts">
    import { page } from "$app/state";
    import { userStore } from "$lib/stores/auth";
    import Icon from "@iconify/svelte";
    let email = "";
    let password = "";
    let showPassword = false;
    let loginCheckMessage = "";

    async function handleLogin(event: Event) {
        event.preventDefault();

        const token = await new Promise<string>((resolve) => {
            window.grecaptcha.ready(() =>
                window.grecaptcha.execute(import.meta.env.VITE_GOOGLE_RECAPTCHA_SITE_KEY, { action: "submit" }).then((token: string) => {
                    resolve(token);
                }),
            );
        });

        const res = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ email, password, "g-recaptcha-response": token }),
        });
        const data = await res.json();

        if (data.success) {
            userStore.set({ email });
            window.location.href = "/";
        } else {
            loginCheckMessage = data.message;
        }
    }
</script>

<svelte:head>
    <title>Login Page</title>
    <meta name="description" content="Maximize your returns with Coin Detective. Earn up to 55% cashback on your trades." />
    <script src="https://www.google.com/recaptcha/api.js?render={import.meta.env.VITE_GOOGLE_RECAPTCHA_SITE_KEY}"></script>
</svelte:head>

<section class="login-container">
    <span class="eyebrow">Welcome Back</span>
    <h2>Sign In</h2>
    <p class="desc">Welcome to Coin Detective Cashback!</p>

    <form class="login-form" on:submit={handleLogin}>
        <input type="email" placeholder="Enter your email" bind:value={email} required />

        <div class="password-row">
            <input type={showPassword ? "text" : "password"} autocomplete="current-password" placeholder="Enter your password" bind:value={password} required />
            <button type="button" class="toggle-password" on:click={() => (showPassword = !showPassword)} aria-label="Show password">
                <Icon icon={showPassword ? "mdi:eye-off" : "mdi:eye"} width="22" height="22" color="#888" />
            </button>
        </div>

        {#if loginCheckMessage}
            <div class="login-check-message">{loginCheckMessage}</div>
        {/if}

        <button type="submit" class="login-btn">Sign In</button>

        <div class="login-actions">
            <span>Forgot your account details?</span>
            <a href={`/user/change-pw?from=${page.url.pathname}`} class="action-link">Reset Password</a>
        </div>

        <div class="login-actions">
            <span>New to Coin Detective?</span>
            <a href="/user/sign-up" class="action-link">Sign Up</a>
        </div>
    </form>
</section>

<style>
    .login-container {
        width: 100%;
        max-width: 26rem;
        margin: 2rem auto;
        padding: 2.4rem 2.2rem;
        text-align: center;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 18px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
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
        margin-bottom: 0.9rem;
    }

    .login-container h2 {
        font-size: 1.7rem;
        font-weight: 700;
        letter-spacing: -0.01em;
        margin: 0 0 0.5rem;
        color: #1c1c1c;
    }

    .desc {
        color: #888;
        margin-bottom: 1.8rem;
        line-height: 1.5;
        font-size: 1rem;
    }

    .login-form {
        display: flex;
        flex-direction: column;
        gap: 0.9rem;
    }

    .login-form input[type="email"],
    .login-form input[type="password"],
    .login-form input[type="text"] {
        width: 100%;
        padding: 0.85rem 1rem;
        font-size: 1rem;
        border: 1px solid #ddd;
        border-radius: 10px;
        background: #fff;
        box-sizing: border-box;
        transition: border-color 0.2s ease;
    }

    .login-form input:focus {
        outline: none;
        border-color: var(--next-button-color);
    }

    .password-row {
        position: relative;
        display: flex;
        align-items: center;
    }

    .password-row input {
        flex: 1;
        padding-right: 2.6rem;
    }

    .toggle-password {
        position: absolute;
        right: 0.6rem;
        background: none;
        border: none;
        display: flex;
        align-items: center;
        cursor: pointer;
        padding: 0.3rem;
    }

    .login-check-message {
        font-size: 0.9rem;
        color: #c0392b;
        background: #fdf1f2;
        border: 1px solid #f3c5cb;
        border-radius: 0.6rem;
        padding: 0.6rem 0.9rem;
        text-align: left;
    }

    .login-actions {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.9rem;
        color: #999;
    }

    .action-link {
        color: var(--next-button-color);
        font-weight: 600;
        text-decoration: none;
        transition: color 0.2s ease;
    }

    .action-link:hover {
        color: #e57900;
        text-decoration: underline;
    }

    .login-btn {
        width: 100%;
        padding: 0.85rem 0;
        background: var(--next-button-color);
        color: #fff;
        font-size: 1.05rem;
        font-weight: 600;
        border: none;
        border-radius: 999px;
        cursor: pointer;
        box-shadow: 0 6px 16px rgba(240, 138, 14, 0.25);
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    .login-btn:hover {
        background: #e57900;
        transform: translateY(-1px);
    }

    @media (max-width: 480px) {
        .login-container {
            width: 100%;
            padding: 1.8rem 1.2rem;
            margin: 1.2rem 0;
            border-radius: 14px;
        }

        .login-actions {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.3rem;
        }

        .desc {
            font-size: 0.92rem;
        }
    }
</style>
