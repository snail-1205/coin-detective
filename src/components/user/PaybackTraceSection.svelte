<script lang="ts">
    import ExchangeLogo from "$components/ExchangeLogo.svelte";
    import { findExchange } from "$lib/exchanges";

    type ExchangePayback = {
        logo: string;
        name: string;
        uid: string;
        datetime: string;
        amount: string;
        won: number;
        link?: string;
    };

    const { paybacks }: { paybacks: UserPayback[] } = $props();

    let converted: ExchangePayback[] = $derived(
        paybacks.map((payback) => ({
            logo: findExchange(payback.exchangeName).logo,
            name: payback.exchangeName,
            uid: payback.uid,
            datetime: new Date(payback.paybackAt).toISOString().slice(0, 10),
            amount: payback.amount,
            won: 15,
        })),
    );
</script>

<div class="table-container">
    <table>
        <thead>
            <tr>
                <th>Exchange</th>
                <th>UID</th>
                <th>Cashback Date</th>
                <th>Cashback</th>
            </tr>
        </thead>
        <tbody>
            {#each converted as p}
                <tr>
                    <td>
                        <div class="exchange-info">
                            <ExchangeLogo logo={p.logo} name={p.name} />
                            <span>{p.name}</span>
                        </div>
                    </td>
                    <td>{p.uid}</td>
                    <td>{p.datetime}</td>
                    <td>
                        <strong class="amount">{p.amount} USDT</strong>
                        {#if p.link}
                            <a href={p.link} class="external-link" target="_blank" rel="noopener noreferrer">🔗</a>
                        {/if}
                    </td>
                </tr>
            {/each}
        </tbody>
    </table>
</div>

<style>
    .table-container {
        background: #fff;
        border: 1px solid #eee;
        border-radius: 12px;
        overflow: hidden;
        overflow-x: auto;
    }

    table {
        width: 100%;
        border-collapse: collapse;
        font-size: 0.92rem;
    }

    th,
    td {
        padding: 0.9rem 1rem;
        text-align: left;
        white-space: nowrap;
    }

    thead {
        background-color: #f7f7f8;
    }

    th {
        font-weight: 700;
        color: #888;
        font-size: 0.8rem;
        letter-spacing: 0.03em;
        text-transform: uppercase;
    }

    tbody tr {
        background-color: #fff;
        border-top: 1px solid #f0f0f0;
        transition: background-color 0.15s ease;
    }

    tbody tr:hover {
        background-color: #fafafa;
    }

    .exchange-info {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .amount {
        color: var(--usdt-color);
        font-weight: 600;
    }

    .external-link {
        color: var(--next-button-color);
        text-decoration: none;
        margin-left: 0.3rem;
    }

    .external-link:hover {
        text-decoration: underline;
    }
</style>
