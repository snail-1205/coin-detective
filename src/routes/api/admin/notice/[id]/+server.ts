import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { deleteNotice, updateNotice } from "$lib/server/repository/notice.repository";
import { insertLog } from "$lib/server/repository/log.repository";

export const PUT: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const id = Number(event.params.id);
    const { title, content } = await event.request.json();

    try {
        const { success } = await updateNotice(id, title, content);

        insertLog(event, "notice/[id]#put", { success: true, title, content });
        return json({ success });
    } catch (e) {
        return json({ success: false, message: "DB 업데이트 실패" }, { status: 500 });
    }
};

export const DELETE: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });
    const id = Number(event.params.id);

    try {
        const { success } = await deleteNotice(id);

        insertLog(event, "notice/[id]#delete", { success: true });

        return json({ success });
    } catch (e) {
        return json({ success: false, message: "DB 업데이트 실패" }, { status: 500 });
    }
};
