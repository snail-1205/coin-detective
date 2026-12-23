import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { saveAuthToken } from "$lib/server/repository/token.repository";
import { insertLog } from "$lib/server/repository/log.repository";

export const POST: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    try {
        const { token } = await event.request.json();

        if (!token) {
            return json({ message: "모든 항목을 입력해 주세요." }, { status: 400 });
        }

        insertLog(event, "save-auth-token", { success: true, email: event.locals.user.email });

        return json(await saveAuthToken({ token }));
    } catch (err: any) {
        console.error("오류:", err);
        return json({ message: err.message }, { status: 500 });
    }
};
