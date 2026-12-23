<script lang="ts">
    import Table from "$components/Table.svelte";
    import Icon from "@iconify/svelte";
    import { onMount } from "svelte";

    let datas: any[] = $state([]);
    let rows: any[][] = $derived(datas.map((v: any) => [v.username, v.userId, v.period]));

    let addUsername = $state("");
    let addPeriod = $state("");
    let statusText = $state("");
    let statusIsError = $state(false);

    onMount(() => {
        fetchTweetUsers();
    });

    async function fetchTweetUsers() {
        const res = await fetch("/api/admin/tweet-users");

        const data = await res.json();
        datas = data;
    }

    async function handleAddTweetUser(username: string, period: number) {
        const res = await fetch("/api/admin/tweet-users", { method: "PUT", body: JSON.stringify({ username, period }) });

        const data = await res.json();
        if (data.success) {
            statusText = "유저 추가에 성공했습니다.";
            statusIsError = false;
            fetchTweetUsers();
        } else {
            statusText = "유저 추가에 실패했습니다." + "  " + data.status;
            statusIsError = true;
        }
    }

    async function handleDeleteTweetUser(id: number) {
        const res = await fetch("/api/admin/tweet-users", { method: "DELETE", body: JSON.stringify({ id }) });
        const data = await res.json();
        if (data.success) {
            statusText = "유저 삭제에 성공했습니다.";
            statusIsError = false;
            fetchTweetUsers();
        } else {
            statusText = "유저 삭제에 실패했습니다." + "  " + data.status;
            statusIsError = true;
        }
    }
</script>

{#snippet deleteButton({ value, index }: { value: any; index: number })}
    <button
        class="icon-button"
        onclick={() => {
            handleDeleteTweetUser(datas[index].id);
        }}
    >
        <Icon icon="mdi:delete-outline" width="20" height="20" color="#c0392b" />
    </button>
{/snippet}

<div class="page">
    <h1>텔레그램</h1>

    <section>
        <h2>트위터 크롤링</h2>
        <Table headers={[{ label: "Username" }, { label: "Id" }, { label: "주기" }, { label: "작업" }]} items={rows} cellByIndex={{ 3: deleteButton }} />
        <div class="add-row">
            <textarea style="flex : 2" placeholder="추가하고자 하는 username을 입력하세요" bind:value={addUsername}></textarea>
            <textarea style="flex : 1" placeholder="주기를 입력하세요(초단위)" bind:value={addPeriod}></textarea>
            <button
                onclick={() => {
                    try {
                        if (Number.isNaN(addPeriod)) {
                            statusText = "주기는 숫자로 입력하셔야 합니다.";
                            statusIsError = true;
                            return;
                        }
                        handleAddTweetUser(addUsername, +addPeriod);
                    } catch (error) {
                    } finally {
                        addUsername = "";
                    }
                }}>추가</button
            >
        </div>
        {#if statusText}
            <div class="status" class:error={statusIsError}>{statusText}</div>
        {/if}
    </section>
</div>

<style>
    .page {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding: 1.6rem 0 2rem;
    }

    h1 {
        font-size: 1.5rem;
        font-weight: 700;
        color: #1c1c1c;
        margin: 0;
    }

    .status {
        font-size: 0.88rem;
        font-weight: 600;
        color: var(--usdt-color);
    }

    .status.error {
        color: #c0392b;
    }

    .add-row {
        margin: 1rem 0 0;
        display: flex;
        gap: 0.6rem;
    }

    .add-row textarea {
        padding: 0.6rem 0.8rem;
        border: 1px solid #ddd;
        border-radius: 8px;
        font-size: 0.92rem;
        resize: vertical;
        transition: border-color 0.2s ease;
    }

    .add-row textarea:focus {
        outline: none;
        border-color: var(--next-button-color);
    }

    .add-row button {
        padding: 0.5rem 1.1rem;
        font-size: 0.92rem;
        font-weight: 600;
        border-radius: 999px;
        background-color: var(--next-button-color);
        color: white;
        border: none;
        cursor: pointer;
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    .add-row button:hover {
        background-color: #e57900;
        transform: translateY(-1px);
    }

    section {
        margin: 0;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 14px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
        padding: 1.4rem 1.6rem;
    }

    h2 {
        font-size: 1.1rem;
        font-weight: 700;
        display: flex;
        margin: 0;
        align-items: center;
        color: #1c1c1c;
    }

    @media (max-width: 768px) {
        section {
            padding: 1.1rem 1.2rem;
        }
    }
</style>
