import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { deleteExchangeRequest } from "$lib/server/repository/exchange.repository";
import { insertLog } from "$lib/server/repository/log.repository";

export const POST: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    try {
        const { id } = await event.request.json();

        if (!id) {
            return json({ message: "모든 항목을 입력해 주세요." }, { status: 400 });
        }

        await deleteExchangeRequest({
            id,
        });

        insertLog(event, "delete-exchange", { success: true, email: event.locals.user.email });

        return json({ success: true });
    } catch (err: any) {
        console.error("오류:", err);
        return json({ message: err.message }, { status: 500 });
    }
};
