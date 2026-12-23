import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { insertLog } from "$lib/server/repository/log.repository";
import { redis } from "$lib/server/db";

export const POST: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    try {
        const { key, value } = await event.request.json();

        if (!key || !value) return json({ message: "모든 항목을 입력해 주세요." }, { status: 400 });

        insertLog(event, "save-info", { key });

        console.log(await redis.set(key, JSON.stringify({ value, updatedAt: Date.now() })));

        return json({ success: true });
    } catch (err: any) {
        console.error("오류:", err);
        return json({ message: err.message }, { status: 500 });
    }
};
