import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { getUserInfo } from "$lib/server/repository/auth.repository";

export const GET: RequestHandler = async ({ locals }) => {
    if (!locals.user) {
        return json({ message: "Authorizatoin failed" }, { status: 403 });
    }

    try {
        const data = await getUserInfo(locals.user.userId);

        return json({ success: true, data });
    } catch (err) {
        console.error("유저정보 요청 조회 오류:", err);
        return json({ message: "서버 오류가 발생했습니다." }, { status: 500 });
    }
};
