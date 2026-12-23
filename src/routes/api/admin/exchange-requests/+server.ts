import { getExchangeRequest } from "$lib/server/repository/exchange.repository";
import { formatDate } from "$lib/utils";
import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";

export const GET: RequestHandler = async ({ locals }) => {
    if (!locals.user || !locals.user.admin) {
        return json({ message: "Authorizatoin failed" }, { status: 403 });
    }
    const list = await getExchangeRequest();

    return json(list.map((data) => ({ ...data, createdAt: formatDate(data.createdAt) })));
};
