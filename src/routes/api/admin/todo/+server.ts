import type { RequestHandler } from "./$types";
import { json } from "@sveltejs/kit";
import { insertLog } from "$lib/server/repository/log.repository";
import { db, Todo } from "$lib/server/db";
import { eq } from "drizzle-orm";

export const GET: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    try {
        const list = await db.select().from(Todo);
        return json({ success: true, list });
    } catch (e) {
        return json({ success: false, message: "DB 요청 실패" }, { status: 500 });
    }
};

export const POST: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const { id, checked } = await event.request.json();

    try {
        insertLog(event, "todo/post", { success: true, id, checked });

        const [result] = await db.update(Todo).set({ checked }).where(eq(Todo.id, id));

        return json({ success: result.affectedRows > 0 });
    } catch (e) {
        return json({ success: false, message: "DB 요청 실패" }, { status: 500 });
    }
};

export const PUT: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });

    const { title } = await event.request.json();

    try {
        insertLog(event, "todo/put", { success: true, title });
        await db.insert(Todo).values({ title });
        return json({ success: true });
    } catch (e) {
        return json({ success: false, message: "DB 요청 실패" }, { status: 500 });
    }
};

export const DELETE: RequestHandler = async (event) => {
    if (!event.locals.user?.admin) return json({ message: "Authorizatoin failed" }, { status: 403 });
    const { id } = await event.request.json();

    try {
        insertLog(event, "todo/delete", { success: true, id });

        const [result] = await db.delete(Todo).where(eq(Todo.id, id));
        return json({ success: result.affectedRows > 0 });
    } catch (e) {
        return json({ success: false, message: "DB 요청 실패" }, { status: 500 });
    }
};
