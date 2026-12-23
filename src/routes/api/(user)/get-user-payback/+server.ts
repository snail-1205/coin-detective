import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { getUserPayback } from "$lib/server/repository/exchange.repository";

export const GET: RequestHandler = async ({ locals }) => {
    if (!locals.user) {
        return json({ message: "Authorizatoin failed" }, { status: 403 });
    }

    try {
        // 사용자의 신청 목록을 조회
        const requests = await getUserPayback({ email: locals.user.email });

        return json({ success: true, data: requests });
    } catch (err) {
        console.error("거래소 요청 조회 오류:", err);
        return json({ message: "서버 오류가 발생했습니다." }, { status: 500 });
    }
};
