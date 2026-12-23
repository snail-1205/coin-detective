import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { getEntranceTrend } from "$lib/server/repository/bot.repository";

export const GET: RequestHandler = async ({ locals, url }) => {
    if (!locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const days = url.searchParams.get("days");
    const trend = await getEntranceTrend(days ? parseInt(days) : undefined);

    return json({ success: true, trend });
};
