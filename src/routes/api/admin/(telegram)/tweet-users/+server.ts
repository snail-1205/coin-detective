import { insertLog } from "$lib/server/repository/log.repository";
import { db, TweetUsers } from "$lib/server/db";
import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";

export const GET: RequestHandler = async ({ locals }) => {
    if (!locals.user?.admin) {
        return json({ message: "Authorizatoin failed" }, { status: 403 });
    }
    const list = await db.select().from(TweetUsers);

    return json(list);
};

export const PUT: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const { username, period } = await event.request.json();

    const res = await fetch(`${process.env.API_BASE_URL!}api/add-tweet-user`, {
        method: "POST",
        body: JSON.stringify({ username, period }),
        headers: {
            "Content-Type": "application/json",
            Authorization: process.env.API_AUTHORIZATION!,
        },
    });

    insertLog(event, "add-tweet-user", { username, period: Math.max(30, period) });
    const data = await res.json();

    return json({ success: data.success, userId: data.userId, status: data.status });
};

export const DELETE: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const { id } = await event.request.json();

    const res = await fetch(`${process.env.API_BASE_URL!}api/delete-tweet-user`, {
        method: "POST",
        body: JSON.stringify({ id }),
        headers: {
            "Content-Type": "application/json",
            Authorization: process.env.API_AUTHORIZATION!,
        },
    });

    const data = await res.json();

    insertLog(event, "delete-tweet-user", { success: data.success, id });

    return json({ success: data.success });
};
