<script lang="ts">
    import Header from "$components/Header.svelte";
    import Icon from "@iconify/svelte";
    import { page } from "$app/state";

    let { children } = $props();

    const navItems = [
        { href: "/core", label: "대시보드", icon: "mdi:view-dashboard-outline" },
        { href: "/core/users", label: "유저 관리", icon: "mdi:account-group-outline" },
        { href: "/core/exchange", label: "거래소 신청 관리", icon: "mdi:swap-horizontal" },
        { href: "/core/inquiry", label: "고객문의", icon: "mdi:message-text-outline" },
        { href: "/core/payback", label: "페이백 대시보드", icon: "mdi:cash-multiple" },
        { href: "/core/bot", label: "봇 관리", icon: "mdi:robot-outline" },
        { href: "/core/telegram", label: "텔레그램", icon: "mdi:telegram" },
        { href: "/core/news-judge", label: "뉴스 중복판단", icon: "mdi:newspaper-variant-outline" },
    ];

    function isActive(href: string) {
        return href === "/core" ? page.url.pathname === "/core" : page.url.pathname.startsWith(href);
    }
</script>

<svelte:head>
    <title>어드민 페이지 - 코인탐정</title>
    <meta name="viewport" content="width=1200" />
</svelte:head>

<Header />

<main>
    <nav class="link-container">
        <span class="nav-title">Admin</span>
        {#each navItems as item}
            <a href={item.href} class="link-box" class:active={isActive(item.href)}>
                <Icon icon={item.icon} width="20" height="20" />
                {item.label}
            </a>
        {/each}
    </nav>
    <div class="main-container">
        {@render children()}
    </div>
</main>

<style>
    .main-container {
        display: flex;
        flex-direction: column;
        width: 100%;
        padding: 0;
        box-sizing: border-box;
    }

    .nav-title {
        display: block;
        font-size: 0.78rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #6b7280;
        padding: 0 1.2rem 1rem;
    }

    .link-box {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        width: auto;
        box-sizing: border-box;
        padding: 0.65rem 1rem;
        margin: 0.1rem 0.7rem;
        border-radius: 8px;
        font-size: 0.88rem;
        font-weight: 500;
        line-height: 1.3;
        color: #c7cad1;
        transition: background-color 0.15s ease, color 0.15s ease;
    }

    .link-box :global(svg) {
        flex-shrink: 0;
    }

    .link-box:hover {
        background: rgba(255, 255, 255, 0.06);
        color: #fff;
    }

    .link-box.active {
        background: var(--next-button-color);
        color: #fff;
    }

    .link-container {
        position: fixed;
        display: flex;
        flex-direction: column;
        padding-top: 1.6rem;
        left: 0;
        width: 14rem;
        height: 100vh;
        background: #161923;
        box-sizing: border-box;
    }

    a {
        width: 100%;
        text-decoration: none;
        color: #fff;
        font-size: 1rem;
    }

    main {
        flex: 1;
        display: flex;
        justify-content: flex-start;
        align-items: flex-start;
        width: calc(100% - 14rem);
        min-width: 0;
        min-height: calc(100% - 64px);
        padding: 0 1rem;
        gap: 30px;
        margin-left: 14rem;
        margin-right: 1rem;
        margin-top: 64px;
        box-sizing: border-box;
    }
</style>
