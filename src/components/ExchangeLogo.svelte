<script lang="ts">
    const { logo, name, size = "24" } = $props();
</script>

<div class="info">
    <img src={logo} alt={name} style="width: {size}px; height: {size}px" class="logo" />
</div>

<style>
    .logo {
        background: #878787;
        padding: 5px;
        border-radius: 50%;
    }
</style>
