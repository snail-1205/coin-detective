import { db, Inquiry, User } from "../db";
import { eq, desc, and } from "drizzle-orm";

export async function insertInquiry(inquiry: typeof Inquiry.$inferInsert) {
    const result = await db.insert(Inquiry).values(inquiry);

    return { insertId: result[0].insertId };
}

export async function getInquirys() {
    const rows = await db
        .select({
            id: Inquiry.id,
            title: Inquiry.title,
            message: Inquiry.message,
            status: Inquiry.status,
            response: Inquiry.response,
            createdAt: Inquiry.createdAt,
            email: User.email,
        })
        .from(Inquiry)
        .innerJoin(User, eq(Inquiry.userId, User.userId))
        .orderBy(desc(Inquiry.createdAt));

    return rows;
}

export async function getInquirysByUserId(userId: number) {
    return db.select().from(Inquiry).where(eq(Inquiry.userId, userId));
}

export async function getInquiryByUserId(userId: number, id: number) {
    const result = await db
        .select()
        .from(Inquiry)
        .where(and(eq(Inquiry.userId, userId), eq(Inquiry.id, id)))
        .limit(1);

    return result[0];
}

export async function getInquiryById(id: number) {
    const result = await db.select().from(Inquiry).where(eq(Inquiry.id, id)).limit(1);

    return result[0];
}
