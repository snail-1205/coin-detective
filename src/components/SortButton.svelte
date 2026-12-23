<script lang="ts">
    import Icon from "@iconify/svelte";
    const { sortKey = $bindable(), get, label } = $props();
    const descActive = $derived(sortKey.key == label && sortKey.dir == "desc");
    const ascActive = $derived(sortKey.key == label && sortKey.dir == "asc");

    function getClickLoad(dir: string) {
        return () => {
            sortKey.dir = dir;
            sortKey.key = label;
            sortKey.get = get;
        };
    }
</script>

<div class="sort" role="group" aria-label={`${label} sorting`}>
    <button aria-label={`Sort ${label} ascending`} onclick={getClickLoad("asc")}>
        <Icon icon="mdi:triangle" width="8" height="8" color={ascActive ? "var(--next-button-color)" : "#c2c2c2"} />
    </button>
    <button aria-label={`Sort ${label} descending`} onclick={getClickLoad("desc")}>
        <Icon icon="mdi:triangle-down" width="8" height="8" color={descActive ? "var(--next-button-color)" : "#c2c2c2"} />
    </button>
</div>

<style>
    .sort {
        position: absolute;
        right: 8px;
        top: 50%;
        translate: 0 -50%;
        display: flex;
        flex-direction: column;
    }
    .sort button {
        border: 0;
        background: transparent;
        padding: 0;
        border-radius: 4px;
        cursor: pointer;
        opacity: 0.6;
    }
</style>
