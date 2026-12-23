<script lang="ts">
    type Job = {
        name: string;
        nextExecution: string;
        lastExecuted: string;
    };
    import { onMount } from "svelte";

    const nameMap: Record<string, string> = {
        "run-withdraw": "인출",
        "run-payback": "페이백 새로고침",
    };

    let jobs: Job[] = $state([]);

    onMount(async () => {
        const res = await fetch("/api/admin/get-payback-job");
        jobs = await res.json();
    });
</script>

<style>
    .dashboard {
        width: 100%;
        margin: 2rem auto;
        padding: 0.5rem;
        font-family: "Segoe UI", sans-serif;
        box-sizing: border-box;
    }

    h2 {
        text-align: center;
        color: #333;
        margin-bottom: 1.5rem;
    }

    .job-list {
        max-height: 400px; /* 높이 고정 */
        overflow-y: auto;
        text-align: center;
    }

    ul {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    li {
        padding: 1rem;
        margin-bottom: 1rem;
        background-color: var(--color-bg-main);
        border-radius: 0.75rem;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.03);
    }

    .job-name {
        font-weight: bold;
        font-size: 1.1rem;
        color: #0077cc;
    }

    .label {
        font-weight: 500;
        color: #555;
        margin-right: 0.25rem;
    }

    .value {
        color: #222;
    }

    .loading {
        text-align: center;
        color: #777;
        font-style: italic;
    }
</style>

<div class="dashboard">
    <h2>예정된 작업 대시보드</h2>
    {#if jobs.length > 0}
        <div class="job-list">
            <ul>
                {#each jobs as job}
                    <li>
                        <div class="job-name">{nameMap[job.name]}</div>
                        <div><span class="label">다음 실행 : </span> <span class="value">{job.nextExecution}</span></div>
                        <div><span class="label">마지막 실행 : </span> <span class="value">{job.lastExecuted ?? "Not run yet"}</span></div>
                    </li>
                {/each}
            </ul>
        </div>
    {:else}
        <p class="loading">📡 Loading job status...</p>
    {/if}
</div>
