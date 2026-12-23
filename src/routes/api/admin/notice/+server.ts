import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { createNotice } from "$lib/server/repository/notice.repository";
import { insertLog } from "$lib/server/repository/log.repository";

export const POST: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const { title, content } = await event.request.json();

    try {
        const { insertId } = await createNotice({ title, content });

        insertLog(event, "notice", { success: true, email: event.locals.user.email, title, content });

        return json({ id: insertId });
    } catch (e) {
        return json({ success: false, message: "DB 업데이트 실패" }, { status: 500 });
    }
};
