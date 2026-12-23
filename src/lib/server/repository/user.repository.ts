import { asc, eq } from "drizzle-orm";
import { db, Exchanges, User } from "../db";

export async function getUsers() {
    const results = await db
        .select({
            user: User,
            id: Exchanges.id,
            uid: Exchanges.uid,
            yesterday: Exchanges.yesterdayPayback,
            exchangeName: Exchanges.exchangeName,
            total: Exchanges.totalPayback,
            remain: Exchanges.remainPayback,
            createdAt: Exchanges.createdAt,
        })
        .from(User)
        .rightJoin(Exchanges, eq(User.email, Exchanges.email))
        .orderBy(asc(User.userId))
        .groupBy(Exchanges.uid);

    return results;
}
