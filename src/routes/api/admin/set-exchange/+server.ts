import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { setExchangeRequest } from "$lib/server/repository/exchange.repository";
import { insertLog } from "$lib/server/repository/log.repository";

export const POST: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    try {
        const { id, status } = await event.request.json();

        if (!id || !status) return json({ message: "모든 항목을 입력해 주세요." }, { status: 400 });

        // 저장 로직 (DB 연결 필요)
        await setExchangeRequest({
            id,
            status,
        });

        insertLog(event, "set-exchange", { success: true, email: event.locals.user.email, id, status });

        return json({ success: true });
    } catch (err: any) {
        console.error("오류:", err);
        return json({ message: err.message }, { status: 500 });
    }
};
