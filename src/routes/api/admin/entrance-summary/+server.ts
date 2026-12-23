import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { getEntranceSummary } from "$lib/server/repository/bot.repository";

export const GET: RequestHandler = async ({ locals, url }) => {
    if (!locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const date = url.searchParams.get("date") ?? undefined;
    const summary = await getEntranceSummary(date);

    return json({ success: true, ...summary });
};
