import { insertLog } from "$lib/server/repository/log.repository";
import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";

export const POST: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const res = await fetch(`${process.env.API_BASE_URL!}api/refresh-payback`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: process.env.API_AUTHORIZATION!,
        },
    });

    const data = await res.json();

    insertLog(event, "refresh-payback", { success: true, email: event.locals.user.email });

    return json({ success: data.success });
};
