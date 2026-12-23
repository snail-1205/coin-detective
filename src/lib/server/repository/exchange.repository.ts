import { db, UserExchange, User, UserPayback, Exchanges } from "../db";
import { eq, desc, and } from "drizzle-orm";

export async function getExchangeRequest() {
    const rows = await db
        .select({
            id: UserExchange.id,
            email: UserExchange.email,
            exchangeName: UserExchange.exchangeName,
            uid: UserExchange.uid,
            createdAt: UserExchange.createdAt,
            status: UserExchange.status,
            nickname: User.nickname,
        })
        .from(UserExchange)
        .innerJoin(User, eq(UserExchange.email, User.email))
        .orderBy(desc(UserExchange.createdAt));

    return rows;
}

export async function addManualExchange({ uid, exchangeName }: { uid: string; exchangeName: string }) {
    const result = await db.insert(UserExchange).values({ uid, exchangeName, status: "verified" });

    return { success: result[0].affectedRows === 1 };
}

export async function setExchangeRequest({ id, status }: { id: number; status: string }) {
    const result = await db.update(UserExchange).set({ status }).where(eq(UserExchange.id, id));

    return { success: result[0].affectedRows > 0 };
}

export async function deleteExchangeRequest({ id }: { id: number }) {
    const result = await db.delete(UserExchange).where(eq(UserExchange.id, id));

    return { success: result[0].affectedRows === 1 };
}

export async function saveExchangeRequest(userExchange: typeof UserExchange.$inferInsert): Promise<{ success: boolean }> {
    const prevExchange = await db
        .select()
        .from(UserExchange)
        .where(and(eq(UserExchange.uid, userExchange.uid), eq(UserExchange.exchangeName, userExchange.exchangeName)));

    if (prevExchange.length == 0) {
        const result = await db.insert(UserExchange).values(userExchange);
        return { success: result[0].affectedRows === 1 };
    } else {
        if (!userExchange.email || prevExchange[0].email) return { success: false };
        const [result] = await db
            .update(UserExchange)
            .set({ email: userExchange.email })
            .where(and(eq(UserExchange.uid, userExchange.uid), eq(UserExchange.exchangeName, userExchange.exchangeName)));
        return { success: result.affectedRows > 0 };
    }
}

export async function getRecentPayback() {
    const results = await db
        .select({
            exchangeName: UserPayback.exchangeName,
            uid: UserPayback.uid,
            paybackAt: UserPayback.paybackAt,
            amount: UserPayback.amount,
        })
        .from(UserPayback)
        .orderBy(desc(UserPayback.createdAt))
        .limit(5);

    return results;
}

export async function getUserPayback({ email }: { email: string }) {
    const results = await db
        .select({
            id: UserPayback.id,
            exchangeName: UserPayback.exchangeName,
            uid: UserPayback.uid,
            paybackAt: UserPayback.paybackAt,
            amount: UserPayback.amount,
        })
        .from(UserPayback)
        .innerJoin(UserExchange, eq(UserPayback.uid, UserExchange.uid))
        .where(eq(UserExchange.email, email));

    return results.map((payback) => ({ ...payback, amount: (+payback.amount).toFixed(1) }));
}

export async function getUserExchange({ email }: { email: string }) {
    const rows = await db
        .select({
            exchangeName: Exchanges.exchangeName,
            uid: Exchanges.uid,
            yesterdayPayback: Exchanges.yesterdayPayback,
            remainPayback: Exchanges.remainPayback,
            totalPayback: Exchanges.totalPayback,
            status: Exchanges.status,
        })
        .from(Exchanges)
        .where(eq(Exchanges.email, email));

    const converted = rows.map((exchange) => ({
        ...exchange,
        yesterdayPayback: (+exchange.yesterdayPayback).toFixed(3),
        remainPayback: (+exchange.remainPayback).toFixed(3),
        totalPayback: (+exchange.totalPayback).toFixed(3),
    }));

    return converted;
}
