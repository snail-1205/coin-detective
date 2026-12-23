import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { setHelp } from "$lib/server/repository/bot.repository";
import { insertLog } from "$lib/server/repository/log.repository";

export const POST: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    try {
        const { id, content } = await event.request.json();

        if (!id || !content) return json({ message: "올바르지 않은 응답입니다." }, { status: 400 });

        await setHelp(id, content);

        const res = await fetch(`${process.env.API_BASE_URL!}api/set-help`, {
            method: "POST",
            headers: {
                Authorization: process.env.API_AUTHORIZATION!,
            },
        });
        const { success } = await res.json();

        insertLog(event, "set-help", { success: true, email: event.locals.user.email, id, content });

        return json({ success });
    } catch (err: any) {
        console.error("오류:", err);
        return json({ message: err.message }, { status: 500 });
    }
};
