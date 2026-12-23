<script lang="ts">
    import type { Snippet } from "svelte";

    type Row = any[];
    type CellArgs = { value: any; row: Row; index: number };
    type Header = { label: string; width?: string };

    let {
        headers,
        items,
        cellByIndex,
    }: {
        headers: Header[];
        items: Row[];
        cellByIndex?: Record<number, Snippet<[CellArgs]>>;
    } = $props();

    let gridTemplate = $derived(headers.map((h) => h.width || "1fr").join(" "));
</script>

{#snippet DefaultCell({ value }: CellArgs)}
    {value}
{/snippet}

<div class="table-outer-wrapper">
    <div class="table-inner-wrapper">
        <div class="table" style="grid-template-columns: {gridTemplate};">
            {#each headers as header}
                <div class="th">{header.label}</div>
            {/each}

            {#each items as row, idx}
                {#each headers as _, i}
                    <div class="td">
                        {@render (cellByIndex?.[i] ?? DefaultCell)({ value: row[i], row, index: idx })}
                    </div>
                {/each}
            {/each}
        </div>
    </div>
</div>

<style>
    .table-outer-wrapper {
        overflow-x: auto;
        margin-top: 0.8rem;
        border: 1px solid #ececec;
        border-radius: 10px;
    }
    .table-inner-wrapper {
        max-height: calc(36px * 6);
        overflow-y: auto;
    }
    .table {
        display: grid;
        min-width: 100%;
    }
    .th,
    .td {
        border-bottom: 1px solid #f1f1f1;
        padding: 0.6rem 0.8rem;
        height: 24px;
        white-space: nowrap;
        font-size: 0.88rem;
    }
    .th {
        background-color: #f0f1f3;
        color: #666;
        font-size: 0.78rem;
        letter-spacing: 0.02em;
        position: sticky;
        top: 0;
        z-index: 1;
        font-weight: 700;
    }
</style>
