<script lang="ts">
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import EmailVerifyModal from "$components/user/EmailVerifyModal.svelte";
    import { isValidPassword } from "$lib/utils";

    let email = $state("");
    let password = $state("");
    let authCode = $state("");
    let code = $state("");
    let showModal = $state(false);
    let codeValid = $state(false);
    let codeMessage = $state("");
    let passwordValid = $state(false);
    let passwordMessage = $state("");

    const from = $derived(page.url.searchParams.get("from"));
    const to = $derived(from == "/user/sign-in" ? "/user/sign-in" : "/user/my-page");

    $effect(() => {
        codeValid = code.length === 6 && /^\d{6}$/.test(code);
        codeMessage = code.length === 0 ? "" : codeValid ? "" : "Invalid verification code.";

        passwordValid = isValidPassword(password);
        passwordMessage = password.length == 0 ? "" : passwordValid ? "This password is available." : "Your password must be 8–20 characters long and include both letters and numbers.";
    });

    async function handleSubmit(event: Event) {
        event.preventDefault();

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
            body: JSON.stringify({ email, password, type: "change-pw", "g-recaptcha-response": token }),
        });
        const data = await res.json();
        if (data.success) {
            showModal = true;
            authCode = data.authCode;
        } else {
            alert(`${data.message}`);
        }
    }

    async function onSubmit() {
        const res = await fetch("/api/change-pw", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ authCode, password, code }),
        });

        const data = await res.json();

        if (data.success) {
            alert("Your password has been successfully updated.");
            goto(to);
        } else {
            alert(data.message);
            showModal = false;
        }
    }
</script>

<svelte:head>
    <title>Password Change</title>
    <meta name="description" content="Maximize your returns with Coin Detective. Earn up to 55% cashback on your trades." />
    <script src="https://www.google.com/recaptcha/api.js?render={import.meta.env.VITE_GOOGLE_RECAPTCHA_SITE_KEY}"></script>
</svelte:head>

<div class="container">
    <h1>Change Password</h1>

    <div class="textarea-colomn">
        <p>Email</p>
        <textarea bind:value={email} rows={1} cols={16} placeholder="Enter the email address you used when signing up."></textarea>
    </div>

    <div class="textarea-colomn">
        <p>Password</p>
        <textarea bind:value={password} rows={1} cols={16} placeholder="Enter your new password."></textarea>
    </div>

    <div class="check-message">
        {passwordMessage}
    </div>

    <button onclick={handleSubmit}>Send Verification Code</button>
</div>

<EmailVerifyModal bind:showModal bind:code {onSubmit} />

<style>
    .container {
        background-color: #fff;
        display: flex;
        flex-direction: column;
        width: 60%;
        text-align: center;
        padding: 2rem 1rem;
        gap: 2rem;
        box-sizing: border-box;

        align-items: center;
        background-color: #fff;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        border-radius: 0.3rem;
    }

    textarea {
        width: 90%;
        box-sizing: border-box;
        flex: 1;
    }
    button {
        width: 90%;
    }

    p {
        text-align: start;
        font-size: 1.2rem;
        width: 90%;
        margin: 0;
    }

    .textarea-colomn {
        flex-direction: column;
        align-items: center;
        display: flex;
        width: 100%;
        gap: 1rem;
    }

    .check-message {
        font-size: 0.97em;
        color: #1976d2;
        margin-top: -0.7em;
        margin-bottom: 0.3em;
        text-align: left;
        min-height: 1.3em;
        padding-left: 0.2em;
    }

    @media (max-width: 768px) {
        .container {
            width: 100%;
            margin: 1rem;
        }
    }
</style>
