import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { saveExchangeRequest } from "$lib/server/repository/exchange.repository";
import { insertLog } from "$lib/server/repository/log.repository";

export const POST: RequestHandler = async (event) => {
    if (!event.locals.user) return json({ message: "Authorizatoin failed" }, { status: 403 });

    try {
        const { exchange, uid } = await event.request.json();

        if (!exchange || !uid) {
            return json({ message: "모든 항목을 입력해 주세요." }, { status: 400 });
        }

        const { success } = await saveExchangeRequest({
            email: event.locals.user.email,
            exchangeName: exchange,
            uid,
        });

        insertLog(event, "exchange-request", { success: true, email: event.locals.user.email, exchange, uid });

        return json({ success });
    } catch (err: any) {
        console.error("거래소 신청 오류:", err);
        return json({ message: err.message }, { status: 500 });
    }
};
