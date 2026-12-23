<script lang="ts">
    import { goto } from "$app/navigation";
    import { userStore } from "$lib/stores/auth";
    import { browser } from "$app/environment";
    import { onMount } from "svelte";

    let menuOpen = $state(false);

    async function handleLogout() {
        await fetch("/api/logout", {
            method: "POST",
            credentials: "include",
        });

        userStore.set(null);
        goto("/");
    }

    function closeMenu() {
        menuOpen = false;
    }

    $effect(() => {
        if (browser) {
            document.body.style.overflow = menuOpen ? "hidden" : "";
        }
        return () => {
            if (browser) {
                document.body.style.overflow = "";
            }
        };
    });

    onMount(() => {
        const handleKeydown = (event: KeyboardEvent) => {
            if (menuOpen && event.key === "Escape") {
                closeMenu();
            }
        };

        window.addEventListener("keydown", handleKeydown);

        return () => {
            window.removeEventListener("keydown", handleKeydown);
        };
    });
</script>

{#snippet mainNavLinks({ onClick = () => {} })}
    <a href="/payback" onclick={onClick}>Payback</a>
    <a href="/notice" onclick={onClick}>Notice</a>
{/snippet}

{#snippet userActions({ onClick = () => {} })}
    {#if browser}
        {#if $userStore}
            {#if $userStore.admin}
                <a href="/core" onclick={onClick}>Admin Page</a>
            {/if}
            <a href="/user/my-page" onclick={onClick}>My Page</a>
            <a href="/user/support" onclick={onClick}>Support</a>
            <button
                onclick={() => {
                    onClick();
                    handleLogout();
                }}>logout</button
            >
        {:else}
            <a href="/user/sign-in" onclick={onClick}>Login</a>
            <a href="/user/sign-up" onclick={onClick}>Registeration</a>
        {/if}
    {/if}
{/snippet}

<header>
    <div class="header-wrapper">
        <a href="/" class="logo">
            <img src="/favicon.svg" alt="name" />
            CoinDetective Payback
        </a>

        <nav class="nav-menu">{@render mainNavLinks({})}</nav>
        <div class="nav-actions">{@render userActions({})}</div>

        <button class="hamburger" aria-label="Menu" onclick={() => (menuOpen = !menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
        </button>
    </div>
</header>

{#if menuOpen}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="mobile-menu-bg" onclick={closeMenu}></div>
    <div class="mobile-menu">
        <div class="nav-actions">
            {@render mainNavLinks({ onClick: closeMenu })}
            {@render userActions({ onClick: closeMenu })}
        </div>
    </div>
{/if}

<style>
    header {
        width: 100%;
        height: 64px;
        background: #fff;
        position: fixed;
        top: 0;
        left: 0;
        z-index: 100;
        display: flex;
        justify-content: center;
    }

    .header-wrapper {
        padding: 0 1rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-width: 0;
        border-bottom: 1px solid #eee;
        box-sizing: border-box;
        width: 100%;
        height: 100%;
        max-width: 60rem;
    }

    .logo {
        display: flex;
        align-items: center;
        font-weight: bold;
        font-size: 1.2rem;
        color: #222;
        letter-spacing: -1px;
        white-space: nowrap;
        text-decoration: none;
    }

    .logo img {
        width: 28px;
        height: 28px;
        margin-right: 0.6rem;
        vertical-align: middle;
    }

    .nav-menu {
        display: flex;
        gap: 2rem;
        margin: 0 auto;
    }

    .nav-menu a:hover {
        color: #1976d2;
    }

    .nav-actions {
        display: flex;
        gap: 1.2rem;
        right: 5rem;
    }

    .nav-menu a,
    .nav-actions a,
    .nav-actions button {
        color: #444;
        text-decoration: none;
        font-size: 1.08rem;
        font-weight: 500;
        text-align: start;
        transition: color 0.15s;
        background: none;
        border: none;
        cursor: pointer;
        padding: 0;
    }

    .nav-actions button:hover,
    .nav-actions a:hover {
        color: #1976d2;
    }

    .hamburger {
        display: none;
        flex-direction: column;
        justify-content: center;
        width: 32px;
        height: 32px;
        cursor: pointer;
        background: none;
        border: none;
        padding: 0;
        z-index: 110;
    }
    .hamburger span {
        display: block;
        width: 24px;
        height: 3px;
        margin: 4px 0;
        background: #444;
        border-radius: 2px;
        transition: 0.3s;
    }

    @media (max-width: 768px) {
        .nav-menu,
        .nav-actions {
            display: none;
        }

        .hamburger {
            display: flex;
        }

        .mobile-menu {
            display: flex;
            flex-direction: column;
            position: fixed;
            top: 64px;
            left: 0;
            width: 100vw;
            background: #fff;
            box-shadow: 0 2px 16px rgba(0, 0, 0, 0.08);
            z-index: 150;
            padding: 1.5rem 1.2rem;
            gap: 1.5rem;
        }

        .mobile-menu .nav-actions {
            display: flex;
            flex-direction: column;
            gap: 1.2rem;
            margin: 0;
        }

        .mobile-menu-bg {
            position: fixed;
            top: 64px;
            left: 0;
            width: 100vw;
            height: calc(100vh - 64px);
            background: rgba(0, 0, 0, 0.1);
            z-index: 140;
        }
    }
</style>
