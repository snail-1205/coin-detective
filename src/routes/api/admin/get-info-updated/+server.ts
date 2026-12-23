import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { redis } from "$lib/server/db";
import { formatUtcDate } from "$lib/utils";

export const POST: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    try {
        const { key } = await event.request.json();
        const data = await redis.get(key);
        if (!data) throw new Error("can't find key");

        const { updatedAt } = JSON.parse(data);

        return json({ updatedAt: formatUtcDate(new Date(updatedAt)) });
    } catch (err: any) {
        console.error("오류:", err);
        return json({ message: err.message }, { status: 500 });
    }
};
