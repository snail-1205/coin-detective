import { getUsers } from "$lib/server/repository/user.repository";
import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";

export const GET: RequestHandler = async ({ locals }) => {
    if (!locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const users = await getUsers();

    return json({ users });
};
