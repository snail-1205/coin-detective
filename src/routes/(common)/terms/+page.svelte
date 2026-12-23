<script>
    import { TERMS } from "$lib/terms";
</script>

<svelte:head>
    <title>Terms of Service</title>
    <meta name="description" content="CoinDetective Terms of Service" />
</svelte:head>

<div>
    <h1>Terms of Service</h1>
    <p>{TERMS}</p>
</div>

<style>
    p {
        font-family: sans-serif;
        white-space: pre-line;
    }
</style>
