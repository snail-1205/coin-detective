import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { getEntranceLogs } from "$lib/server/repository/bot.repository";

export const GET: RequestHandler = async ({ locals, url }) => {
    if (!locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const room = url.searchParams.get("room");
    const eventType = url.searchParams.get("eventType");
    const search = url.searchParams.get("search");
    const page = url.searchParams.get("page");
    const limit = url.searchParams.get("limit");

    const logs = await getEntranceLogs({
        page: page ? parseInt(page) : undefined,
        limit: limit ? parseInt(limit) : undefined,
        room: room ? parseInt(room) : undefined,
        eventType: eventType === "join" || eventType === "leave" ? eventType : undefined,
        search: search ?? undefined,
    });

    return json({ success: true, logs });
};
