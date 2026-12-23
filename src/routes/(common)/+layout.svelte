<script lang="ts">
    import Header from "$components/Header.svelte";
    import Footer from "$components/Footer.svelte";
    let { children } = $props();
</script>

<Header />
<main>
    {@render children()}
</main>
<Footer />

<style>
    main {
        flex: 1;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        flex-direction: column;
        padding: 1rem;
        width: 100%;
        min-width: 0;
        max-width: 60rem;
        min-height: 90vh;
        gap: 30px;
        margin: 0 auto;
        margin-top: 64px;
        box-sizing: border-box;
    }
    @media (max-width: 768px) {
        main {
            margin-top: 4.2rem;
            padding: 0.5rem;
        }
    }
</style>
