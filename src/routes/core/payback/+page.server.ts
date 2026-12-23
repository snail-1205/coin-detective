import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals, fetch }) => {
    const { user } = locals;

    if (!user?.admin) {
        throw error(403, "접근 권한이 없습니다.");
    }

    const res = await fetch("/api/admin/get-jobs");

    if (!res.ok) {
        throw error(res.status, "작업 목록을 불러오는 데 실패했습니다.");
    }

    const data = await res.json();

    return data;
};
