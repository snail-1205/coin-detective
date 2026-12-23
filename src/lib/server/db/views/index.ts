import { sql, eq } from "drizzle-orm";
import { mysqlView } from "drizzle-orm/mysql-core";
import { UserExchange, UserPayback } from "../schema";

export const Exchanges = mysqlView("exchanges").as((qb) =>
    qb
        .select({
            exchangeName: UserExchange.exchangeName,
            email: UserExchange.email,
            id: UserExchange.id,
            uid: UserExchange.uid,
            createdAt: UserExchange.createdAt,
            yesterdayPayback: UserExchange.yesterdayPayback,
            remainPayback: sql<number>`
                            COALESCE(${UserExchange.totalPayback} - SUM(${UserPayback.amount}), ${UserExchange.totalPayback})
                            `.as("remain_payback"),
            totalPayback: UserExchange.totalPayback,
            status: UserExchange.status,
        })
        .from(UserExchange)
        .leftJoin(UserPayback, eq(UserExchange.uid, UserPayback.uid))
        .groupBy(UserExchange.uid, UserExchange.exchangeName, UserExchange.yesterdayPayback, UserExchange.totalPayback, UserExchange.status),
);
