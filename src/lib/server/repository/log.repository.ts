import { db } from "$lib/server/db";
import type { RequestEvent } from "@sveltejs/kit";
import { Log } from "../db/schema/Log.entity";

export async function insertLog(event: RequestEvent, eventType: string, metadata: Record<string, any>) {
    const ip = event.getClientAddress();
    const userAgent = event.request.headers.get("user-agent") ?? "no user agent";

    await db.insert(Log).values({
        ipAddr: ip,
        userAgent,
        eventType,
        metadata,
    });
}
