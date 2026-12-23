<script lang="ts">
    export let open: boolean = false;
    export let onClose: () => void = () => {};
</script>

{#if open}
    <div class="modal-backdrop" on:click={onClose}></div>
    <div class="modal">
        <button class="close-btn" aria-label="Close" on:click={onClose}>×</button>
        <h2>Sign Up Successful!</h2>
        <p>You can now proceed to the login page.</p>
        <a class="login-btn" href="/user/sign-in" on:click={onClose}> Go to Login Page </a>
    </div>
{/if}

<style>
    .modal-backdrop {
        position: fixed;
        left: 0;
        top: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.18);
        z-index: 1000;
    }
    .modal {
        position: fixed;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        background: #fff;
        border-radius: 20px;
        box-shadow: 0 4px 24px #0001;
        min-width: 320px;
        max-width: 94vw;
        width: 340px;
        padding: 2rem 1.5rem 1.5rem 1.5rem;
        z-index: 1001;
        text-align: center;
    }
    .close-btn {
        position: absolute;
        right: 1.2rem;
        top: 1.2rem;
        background: none;
        border: none;
        font-size: 1.7rem;
        color: #333;
        cursor: pointer;
    }
    h2 {
        font-size: 1.2rem;
        font-weight: bold;
        margin-bottom: 1.1rem;
        line-height: 1.5;
    }
    .login-btn {
        display: block;
        margin: 1.2rem auto 0 auto;
        padding: 0.9rem 0;
        width: 100%;
        background: #ffd600;
        color: #222;
        border: none;
        border-radius: 8px;
        font-weight: bold;
        font-size: 1.08rem;
        text-decoration: none;
        transition: background 0.2s;
        cursor: pointer;
    }
    .login-btn:hover {
        background: #ffe066;
    }
</style>
