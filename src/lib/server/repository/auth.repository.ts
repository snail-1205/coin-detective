import bcrypt from "bcrypt";
import { eq, sql } from "drizzle-orm";
import { Exchanges, User, db } from "../db";

export async function getUserInfo(userId: number) {
    const result = await db
        .select({
            id: User.userId,
            nickname: User.nickname,
            email: User.email,
            yesterdayPayback: sql<number>`SUM(${Exchanges.yesterdayPayback})`.as("yesterdayPayback"),
            remainPayback: sql<number>`SUM(${Exchanges.remainPayback})`.as("remainPayback"),
            totalPayback: sql<number>`SUM(${Exchanges.totalPayback})`.as("totalPayback"),
        })
        .from(User)
        .leftJoin(Exchanges, eq(User.email, Exchanges.email))
        .where(eq(User.userId, userId))
        .groupBy(User.userId);

    return result[0];
}

export async function createAccount(account: typeof User.$inferInsert) {
    const [result] = await db.insert(User).values(account);

    return { userId: result.insertId };
}

export async function changePassword(email: string, password: string) {
    const [result] = await db.update(User).set({ password }).where(eq(User.email, email));

    return { success: result.affectedRows > 0 };
}

export async function loginAccount(email: string, password: string): Promise<any> {
    const result = await db.select().from(User).where(eq(User.email, email));

    if (result.length === 0) return { success: false };

    const hashedPassword = result[0].password;

    const isMatch = await bcrypt.compare(password, hashedPassword);
    if (isMatch) {
        return { success: true, userId: result[0].userId, role: result[0].role };
    }
    return { success: false };
}

export async function checkDuplicateEmail(email: string) {
    const count = await db.$count(User, eq(User.email, email));

    return count > 0;
}
