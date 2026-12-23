<script lang="ts">
    const { open, onClose } = $props();

    let uid = $state("");
    let exchangeName = $state("Bybit");

    async function handleSubmit() {
        const res = await fetch("/api/admin/add-manual-exchange", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ uid, exchangeName }),
        });

        const data = await res.json();

        if (data.success) {
            alert("등록이 완료되었습니다.");
        } else {
            alert("등록에 실패했습니다.");
        }
        uid = "";
        onClose();
    }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
{#if open}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div class="modal-backdrop" onclick={onClose}></div>
    <div class="modal">
        <button class="close-btn" aria-label="닫기" onclick={onClose}>×</button>
        <h2>수동 페이백 등록</h2>
        <select bind:value={exchangeName} class="exchange-select">
            <option value="Bybit">Bybit</option>
            <option value="Bitget">Bitget</option>
            <option value="OKX">OKX</option>
            <option value="BingX">BingX</option>
        </select>

        <input type="text" placeholder="UID를 입력해 주세요" bind:value={uid} />
        <button
            class="submit-btn"
            onclick={() => {
                handleSubmit();
            }}>등록하기</button
        >
    </div>
{/if}

<style>
    .exchange-select {
        padding: 0.7rem 0.9rem;
        font-size: 1rem;
        border: 1px solid #ddd;
        border-radius: 10px;
        width: 100%;
        box-sizing: border-box;
        margin-bottom: 0.8rem; /* input과의 간격 */
        background-color: #fff;
        transition: border-color 0.2s ease;
    }
    .exchange-select:focus {
        outline: none;
        border-color: var(--next-button-color);
    }
    input {
        padding: 0.7rem 0.9rem;
        font-size: 1rem;
        border: 1px solid #ddd;
        border-radius: 10px;
        width: 100%;
        box-sizing: border-box;
        margin-bottom: 1.6rem;
        transition: border-color 0.2s ease;
    }
    input:focus {
        outline: none;
        border-color: var(--next-button-color);
    }
    .modal-backdrop {
        position: fixed;
        left: 0;
        top: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.18);
        z-index: 1000;
    }
    .modal {
        position: fixed;
        left: 50%;
        top: 50%;
        display: flex;
        flex-direction: column;
        transform: translate(-50%, -50%);
        background: #fff;
        border: 1px solid #ececec;
        border-radius: 18px;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
        min-width: 320px;
        max-width: 94vw;
        width: 340px;
        padding: 2rem 1.5rem 1.5rem 1.5rem;
        z-index: 1001;
        text-align: center;
    }
    .close-btn {
        position: absolute;
        right: 1.2rem;
        top: 1.2rem;
        background: none;
        border: none;
        font-size: 1.5rem;
        color: #999;
        cursor: pointer;
    }
    h2 {
        font-size: 1.2rem;
        font-weight: 700;
        color: #1c1c1c;
        margin-bottom: 1.1rem;
        line-height: 1.5;
    }
    .submit-btn {
        display: block;
        margin: 0 auto;
        padding: 0.85rem 0;
        width: 100%;
        background: var(--next-button-color);
        color: #fff;
        border: none;
        border-radius: 999px;
        font-weight: 600;
        font-size: 1rem;
        box-shadow: 0 6px 16px rgba(240, 138, 14, 0.25);
        transition: background-color 0.2s ease, transform 0.2s ease;
        cursor: pointer;
    }
    .submit-btn:hover {
        background: #e57900;
        transform: translateY(-1px);
    }
</style>
