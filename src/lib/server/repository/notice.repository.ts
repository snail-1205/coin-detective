import { db, Notice } from "../db";
import { desc, eq } from "drizzle-orm";

export async function getNotices() {
    return db.select().from(Notice).orderBy(desc(Notice.createdAt));
}

export async function getNotice(id: number) {
    const result = await db.select().from(Notice).where(eq(Notice.id, id)).limit(1);
    return result[0];
}

export async function createNotice(notice: typeof Notice.$inferInsert) {
    const [result] = await db.insert(Notice).values(notice);

    return { insertId: result.insertId };
}

export async function updateNotice(id: number, title: string, content: string) {
    const [result] = await db.update(Notice).set({ title, content }).where(eq(Notice.id, id));

    return { success: result.affectedRows > 0 };
}

export async function deleteNotice(id: number) {
    const [result] = await db.delete(Notice).where(eq(Notice.id, id));

    return { success: result.affectedRows > 0 };
}
