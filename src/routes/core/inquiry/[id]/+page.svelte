<script lang="ts">
    export let data;
    export let form;
    const { inquiry } = data;
</script>

<style>
    .container {
        margin: 1.6rem auto 2rem;
        padding: 2rem 2.2rem;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        width: 100%;
        max-width: 36rem;
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 16px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
        box-sizing: border-box;
    }

    h1 {
        font-size: 1.5rem;
        font-weight: 700;
        color: #1c1c1c;
        text-align: left;
        margin: 0 0 1.2rem;
    }

    .container div {
        width: 100%;
    }

    .label {
        font-weight: 600;
        font-size: 0.85rem;
        color: #888;
        margin-bottom: 0.5rem;
        display: block;
    }

    .value-box {
        background: #fafafa;
        border: 1px solid #eee;
        color: #333;
        padding: 0.9rem 1rem;
        border-radius: 10px;
        margin-bottom: 1.4rem;
        white-space: pre-wrap;
        line-height: 1.5;
    }

    form {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: stretch;
    }

    textarea {
        width: 100%;
        padding: 0.9rem 1rem;
        border-radius: 10px;
        border: 1px solid #ddd;
        font-size: 1rem;
        min-height: 150px;
        box-sizing: border-box;
        transition: border-color 0.2s ease;
    }

    textarea:focus {
        outline: none;
        border-color: var(--next-button-color);
    }

    button {
        align-self: flex-end;
        margin-top: 1rem;
        padding: 0.75rem 1.6rem;
        background: var(--next-button-color);
        color: #fff;
        font-weight: 600;
        border-radius: 999px;
        border: none;
        box-shadow: 0 6px 16px rgba(240, 138, 14, 0.25);
        cursor: pointer;
        transition: background-color 0.2s ease, transform 0.2s ease;
    }

    button:hover {
        background: #e57900;
        transform: translateY(-1px);
    }

    .success {
        color: var(--usdt-color);
        background: rgba(90, 189, 125, 0.1);
        border: 1px solid rgba(90, 189, 125, 0.3);
        border-radius: 0.6rem;
        padding: 0.6rem 0.9rem;
        font-size: 0.92rem;
        margin-bottom: 1rem;
    }
    .error {
        color: #c0392b;
        background: #fdf1f2;
        border: 1px solid #f3c5cb;
        border-radius: 0.6rem;
        padding: 0.6rem 0.9rem;
        font-size: 0.92rem;
        margin-bottom: 1rem;
    }

    @media (max-width: 600px) {
        .container {
            padding: 1.4rem 1.2rem;
            border-radius: 12px;
        }

        button {
            width: 100%;
        }
    }
</style>

<svelte:head>
    <title>문의 답변 | 관리자</title>
</svelte:head>

<div class="container">
    <h1>문의 답변 작성</h1>

    {#if form?.success}
        <p class="success">답변이 저장되었습니다.</p>
    {/if}

    {#if form?.error}
        <p class="error">{form.error}</p>
    {/if}

    <span class="label">제목</span>
    <div class="value-box">{inquiry.title}</div>

    <span class="label">문의 내용</span>
    <div class="value-box">{inquiry.message}</div>

    <span class="label">작성일</span>
    <div class="value-box">{inquiry.created_at}</div>

    <form method="POST">
        <label class="label" for="response">답변 내용</label>
        <textarea id="response" name="response" required>{inquiry.response}</textarea>

        <button type="submit">답변 저장</button>
    </form>
</div>
