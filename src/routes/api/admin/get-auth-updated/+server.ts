import { getAuthUpdated } from "$lib/server/repository/token.repository";
import { formatDate } from "$lib/utils";
import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";

export const GET: RequestHandler = async ({ locals }) => {
    if (!locals.user || !locals.user.admin) {
        return json({ message: "Authorizatoin failed" }, { status: 403 });
    }
    const { updatedAt } = await getAuthUpdated();

    return json({ updatedAt: formatDate(updatedAt) });
};
