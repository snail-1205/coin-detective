<script lang="ts">
    import { isValidNickname, isValidPassword } from "$lib/utils";
    import EmailVerifyModal from "$components/user/EmailVerifyModal.svelte";
    import SuccessModal from "$components/user/SuccessModal.svelte";
    import Icon from "@iconify/svelte";
    let email = $state("");
    let nickname = $state("");
    let password = $state("");
    let authCode = $state("");
    let code = $state("");
    let showPassword = $state(false);
    let emailChecked = $state(false);
    let emailCheckMessage = $state("");

    let showModal = $state(false);
    let showSuccessModal = $state(false);
    let agree = $state(false);

    const passwordValid = $derived(isValidPassword(password));
    let passwordMessage = $state("");
    $effect(() => {
        passwordMessage = password.length == 0 ? "" : passwordValid ? "This password is available." : "Your password must be 8–20 characters long and include both letters and numbers.";
    });

    const nicknameValid = $derived(isValidNickname(nickname));
    let nicknameMessage = $state("");
    $effect(() => {
        nicknameMessage = nickname.length == 0 ? "" : nicknameValid ? "This nickname is available." : "Nicknames must be 2–16 characters long and contain only Korean or English letters.";
    });

    const codeValid = $derived(code.length === 6 && /^\d{6}$/.test(code));
    let codeMessage = $state("");
    $effect(() => {
        codeMessage = code.length === 0 ? "" : codeValid ? "" : "Invalid verification code.";
    });

    async function handleSignup(event: Event) {
        event.preventDefault();

        if (!agree) return alert("Please agree to the Terms of Service and Privacy Policy.");

        const token = await new Promise<string>((resolve) => {
            window.grecaptcha.ready(() =>
                window.grecaptcha.execute(import.meta.env.VITE_GOOGLE_RECAPTCHA_SITE_KEY, { action: "submit" }).then((token: string) => {
                    resolve(token);
                }),
            );
        });

        const res = await fetch("/api/send-email-code", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ email, password, type: "create-account", "g-recaptcha-response": token }),
        });
        const data = await res.json();
        if (data.success) {
            showModal = true;
            authCode = data.authCode;
        } else {
            alert(`${data.message}`);
        }
    }

    async function checkEmail() {
        if (!email) {
            emailCheckMessage = "Please enter your email.";
            emailChecked = false;
            return;
        }
        const res = await fetch("/api/check-email", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ email }),
        });
        const data = await res.json();
        emailCheckMessage = data.message;
        emailChecked = data.success;
    }

    async function onSubmit() {
        const res = await fetch("/api/create-account", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ authCode, password, nickname, code }),
        });

        const data = await res.json();
        if (!data.success) {
            codeMessage = data.message;
            return;
        }

        showSuccessModal = true;
    }
</script>

<svelte:head>
    <title>Registeration Page</title>
    <meta name="description" content="Maximize your returns with Coin Detective. Earn up to 55% cashback on your trades." />
    <script src="https://www.google.com/recaptcha/api.js?render={import.meta.env.VITE_GOOGLE_RECAPTCHA_SITE_KEY}"></script>
</svelte:head>
<section class="signup-container">
    <span class="eyebrow">Get Started</span>
    <h2>Sign Up</h2>
    <p class="desc">Welcome to Coin Detective Cashback!</p>

    <form class="signup-form" onsubmit={handleSignup}>
        <div class="email-row">
            <input type="email" placeholder="Enter your email" bind:value={email} required autocomplete="email" />
            <button type="button" class="email-check-btn" onclick={checkEmail} disabled={!email}> Check </button>
        </div>

        {#if emailCheckMessage.length > 0}
            <div class="field-message" class:success={emailChecked} class:error={!emailChecked}>
                {emailCheckMessage}
            </div>
        {/if}

        <input type="text" placeholder="Enter a nickname" bind:value={nickname} required autocomplete="nickname" />

        {#if nicknameMessage.length > 0}
            <div class="field-message" class:success={nicknameValid} class:error={!nicknameValid}>
                {nicknameMessage}
            </div>
        {/if}

        <div class="password-row">
            <input type={showPassword ? "text" : "password"} placeholder="Create a password" bind:value={password} minlength="8" maxlength="20" required />
            <button type="button" class="toggle-password" onclick={() => (showPassword = !showPassword)} aria-label="Show password">
                <Icon icon={showPassword ? "mdi:eye-off" : "mdi:eye"} width="22" height="22" color="#888" />
            </button>
        </div>

        {#if passwordMessage.length > 0}
            <div class="field-message" class:success={passwordValid} class:error={!passwordValid}>
                {passwordMessage}
            </div>
        {/if}

        <label class="agree-row">
            <input type="checkbox" bind:checked={agree} required />
            <span>
                (Required) I agree to Coin Detective Cashback’s
                <a href="/terms" target="_blank">Terms of Service</a>
                and
                <a href="/privacy" target="_blank">Privacy Policy</a>.
            </span>
        </label>

        <button type="submit" class="signup-btn" disabled={!emailChecked || !passwordValid}> Sign Up </button>

        <div class="login-link">
            <span>Already have an account?</span>
            <a href="/user/sign-in" class="action-link">Sign In</a>
        </div>
    </form>
</section>

<EmailVerifyModal bind:showModal {onSubmit} bind:code />
<SuccessModal
    open={showSuccessModal}
    onClose={() => {
        showSuccessModal = false;
        showModal = false;
    }}
/>

<style>
    .signup-container {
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

    .signup-container h2 {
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

    .signup-form {
        display: flex;
        flex-direction: column;
        gap: 0.9rem;
    }

    .signup-form input[type="email"],
    .signup-form input[type="text"],
    .signup-form input[type="password"] {
        width: 100%;
        padding: 0.85rem 1rem;
        font-size: 1rem;
        border: 1px solid #ddd;
        border-radius: 10px;
        background: #fff;
        box-sizing: border-box;
        transition: border-color 0.2s ease;
    }

    .signup-form input:focus {
        outline: none;
        border-color: var(--next-button-color);
    }

    .email-row {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        width: 100%;
    }

    .email-row input[type="email"] {
        flex: 1 1 0;
        width: 0;
        min-width: 0;
    }

    .email-check-btn {
        padding: 0 1.1rem;
        height: 2.9rem;
        font-size: 0.95rem;
        background: var(--next-button-color);
        color: #fff;
        border: none;
        border-radius: 10px;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 0.2s ease;
        white-space: nowrap;
        flex-shrink: 0;
    }

    .email-check-btn:disabled {
        background: #e3e3e3;
        color: #aaa;
        cursor: not-allowed;
    }

    .email-check-btn:hover:enabled {
        background: #e57900;
    }

    .field-message {
        font-size: 0.88rem;
        text-align: left;
        padding: 0.1em 0.2em;
        margin-top: -0.3rem;
    }

    .field-message.success {
        color: var(--usdt-color);
    }

    .field-message.error {
        color: #c0392b;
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

    .agree-row {
        display: flex;
        align-items: flex-start;
        gap: 0.7em;
        font-size: 0.9rem;
        color: #666;
        text-align: left;
        margin-top: 0.2em;
    }

    .agree-row a {
        color: var(--next-button-color);
        text-decoration: underline;
        margin: 0 0.1em;
    }

    .signup-btn {
        width: 100%;
        padding: 0.85rem 0;
        background: var(--next-button-color);
        color: #fff;
        font-weight: 600;
        font-size: 1.05rem;
        border: none;
        border-radius: 999px;
        cursor: pointer;
        margin-top: 0.3rem;
        box-shadow: 0 6px 16px rgba(240, 138, 14, 0.25);
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    .signup-btn:disabled {
        background: #e3e3e3;
        color: #aaa;
        cursor: not-allowed;
        box-shadow: none;
    }

    .signup-btn:hover:enabled {
        background: #e57900;
        transform: translateY(-1px);
    }

    .login-link {
        margin-top: 1rem;
        font-size: 0.9rem;
        color: #999;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 0.5em;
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

    @media (max-width: 480px) {
        .signup-container {
            width: 100%;
            padding: 1.8rem 1.2rem;
            margin: 1.2rem 0;
            border-radius: 14px;
        }

        .desc {
            font-size: 0.92rem;
        }
    }
</style>
