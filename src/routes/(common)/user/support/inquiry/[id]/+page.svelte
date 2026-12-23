<script lang="ts">
    const { data } = $props();
    const { inquiry } = $state(data);
</script>

<style>
    .container {
        width: 100%;
        max-width: 36rem;
        margin: 0 auto;
        padding: 2.2rem 2.2rem;
        background-color: #fff;
        border: 1px solid #ececec;
        border-radius: 16px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
        box-sizing: border-box;
    }

    h1 {
        font-size: 1.6rem;
        font-weight: 700;
        letter-spacing: -0.01em;
        margin: 0 0 1.4rem;
        text-align: left;
    }

    .field {
        margin-bottom: 1.4rem;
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
        white-space: pre-wrap;
        line-height: 1.5;
    }

    .response-box {
        background: rgba(90, 189, 125, 0.08);
        border: 1px solid rgba(90, 189, 125, 0.3);
        border-left: 4px solid var(--usdt-color);
        padding: 0.9rem 1rem;
        border-radius: 10px;
        margin-top: 0.5rem;
        white-space: pre-wrap;
        line-height: 1.5;
        color: #2f5d3f;
    }

    .no-response {
        color: #999;
        font-size: 0.92rem;
    }

    @media (max-width: 600px) {
        .container {
            padding: 1.4rem 1.2rem;
            border-radius: 12px;
        }
    }
</style>

<svelte:head>
    <title>문의 상세보기 | 고객센터</title>
</svelte:head>

<div class="container">
    <h1>문의 상세보기</h1>

    <div class="field">
        <span class="label">제목</span>
        <div class="value-box">{inquiry.title}</div>
    </div>

    <div class="field">
        <span class="label">문의 내용</span>
        <div class="value-box">{inquiry.message}</div>
    </div>

    <div class="field">
        <span class="label">작성일</span>
        <div class="value-box">{inquiry.created_at}</div>
    </div>

    <div class="field">
        <span class="label">답변</span>
        {#if inquiry.response}
            <div class="response-box">{inquiry.response}</div>
        {:else}
            <div class="no-response">아직 답변이 등록되지 않았습니다.</div>
        {/if}
    </div>
</div>
