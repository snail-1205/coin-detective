import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";

export const GET: RequestHandler = async ({ locals, url }) => {
    if (!locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const res = await fetch(`${process.env.API_BASE_URL!}api/news-judge-summary?${url.searchParams.toString()}`, {
        headers: {
            Authorization: process.env.API_AUTHORIZATION!,
        },
    });

    const data = await res.json();

    return json(data);
};
