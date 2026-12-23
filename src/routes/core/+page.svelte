<script lang="ts">
    import Icon from "@iconify/svelte";
    import moment from "moment-timezone";
    import { onMount } from "svelte";

    let todoList: any[] = $state([]);
    let newTodoTitle: string = $state("");

    onMount(getTodos);

    async function getTodos() {
        const res = await fetch("/api/admin/todo");

        const data = await res.json();

        if (data.success) todoList = data.list;
    }

    async function handleTodoPut(title: string) {
        const res = await fetch("/api/admin/todo", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title }),
        });

        const data = await res.json();
        if (data.success) {
            getTodos();
            newTodoTitle = ""; // Clear the input after successful addition
        } else {
            console.error("Failed to update todo item");
        }
    }

    async function handleTodoPost(id: number, checked: boolean) {
        const res = await fetch("/api/admin/todo", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, checked }),
        });

        const data = await res.json();
        if (data.success) {
            todoList = todoList.map((todo: any) => (todo.id === id ? { ...todo, checked: checked ? 1 : 0 } : todo));
        } else {
            console.error("Failed to update todo item");
        }
    }

    async function handleTodoDelete(id: number) {
        const res = await fetch("/api/admin/todo", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id }),
        });

        const data = await res.json();

        if (data.success) {
            todoList = todoList.filter((todo: any) => todo.id !== id);
        } else {
            console.error("Failed to delete todo item");
        }
    }
</script>

<div class="page">
    <h1>대시보드</h1>

    <div class="stat-grid">
        <div class="stat-card">
            <p class="sub-title">가입자</p>
            <p class="value">2<span class="unit">명</span></p>
        </div>
        <div class="stat-card">
            <p class="sub-title">인출량</p>
            <p class="value">4<span class="unit">USDT</span></p>
        </div>
        <div class="stat-card">
            <p class="sub-title">인출 횟수</p>
            <p class="value">1<span class="unit">번</span></p>
        </div>
        <div class="stat-card">
            <p class="sub-title">활성 거래 유저</p>
            <p class="value">4<span class="unit">명</span></p>
        </div>
    </div>

    <section class="todo-container">
        <div class="title">Todo</div>
        <div class="todo-list">
            {#each todoList as { id, title, checked, createdAt }}
                <div class="todo-item">
                    <label for={id} class:done={checked === 1}>{moment(createdAt).tz("Asia/Seoul").format("YYYY-MM-DD")} {title}</label>
                    <div class="todo-actions">
                        <button
                            class="icon-button"
                            onclick={() => {
                                handleTodoDelete(id);
                            }}
                        >
                            <Icon icon="mdi:delete-outline" width="20" height="20" color="#c0392b" />
                        </button>
                        <input type="checkbox" {id} checked={checked === 1} onchange={(e) => handleTodoPost(id, e.currentTarget.checked)} />
                    </div>
                </div>
            {/each}
        </div>
        <div class="add-todo">
            <textarea placeholder="새로운 Todo를 입력하세요" bind:value={newTodoTitle}></textarea>
            <button onclick={() => handleTodoPut(newTodoTitle)}>Todo 추가</button>
        </div>
    </section>
</div>

<style>
    .page {
        display: flex;
        flex-direction: column;
        gap: 1.4rem;
        width: 100%;
        padding: 1.6rem 0;
    }

    h1 {
        font-size: 1.5rem;
        font-weight: 700;
        text-align: left;
        margin: 0;
        color: #1c1c1c;
    }

    .stat-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 1rem;
    }

    .stat-card {
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 14px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
        padding: 1.2rem 1.4rem;
    }

    p {
        margin: 0;
    }

    .sub-title {
        font-size: 0.85rem;
        color: #999;
        font-weight: 500;
        margin-bottom: 0.6rem;
    }

    .value {
        font-size: 1.7rem;
        color: #1c1c1c;
        font-weight: 700;
    }

    .unit {
        font-size: 0.95rem;
        font-weight: 500;
        color: #999;
        margin-left: 0.25rem;
    }

    .todo-container {
        position: relative;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 14px;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.04);
        padding: 1.4rem 1.6rem;
        height: 22rem;
        box-sizing: border-box;
    }

    .title {
        font-size: 1.05rem;
        font-weight: 700;
        color: #1c1c1c;
        margin-bottom: 0.9rem;
    }

    .todo-list {
        height: calc(100% - 8rem);
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
        padding-right: 0.5rem;
    }

    .todo-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0.6rem 0.4rem;
        border-bottom: 1px solid #f0f0f0;
    }

    .todo-item label {
        font-size: 0.92rem;
        color: #333;
    }

    .todo-item label.done {
        color: #bbb;
        text-decoration: line-through;
    }

    .todo-actions {
        display: flex;
        align-items: center;
        gap: 0.6rem;
    }

    .add-todo {
        width: calc(100% - 3.2rem);
        display: flex;
        align-items: center;
        gap: 0.8rem;
        padding: 0;
        position: absolute;
        bottom: 1.4rem;
    }

    .add-todo textarea {
        flex-grow: 1;
        resize: none;
        border-radius: 8px;
    }

    .add-todo button {
        background-color: var(--next-button-color);
        border-radius: 999px;
        white-space: nowrap;
    }
</style>
