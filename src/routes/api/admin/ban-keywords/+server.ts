import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { insertLog } from "$lib/server/repository/log.repository";

export const GET: RequestHandler = async ({ locals }) => {
    if (!locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const res = await fetch(`${process.env.API_BASE_URL!}api/ban-keywords`, {
        headers: {
            Authorization: process.env.API_AUTHORIZATION!,
        },
    });

    const data = await res.json();

    return json(data);
};

export const POST: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const { list } = await event.request.json();
    if (!Array.isArray(list) || !list.every((v) => typeof v === "string")) {
        return json({ message: "올바르지 않은 요청입니다." }, { status: 400 });
    }

    const res = await fetch(`${process.env.API_BASE_URL!}api/ban-keywords`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: process.env.API_AUTHORIZATION!,
        },
        body: JSON.stringify({ list }),
    });

    const data = await res.json();

    insertLog(event, "ban-keywords", { success: data.success, email: event.locals.user.email, list });

    return json(data);
};
