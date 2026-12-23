import { mysqlTable, int, varchar, datetime, decimal, timestamp } from "drizzle-orm/mysql-core";

export const UserPayback = mysqlTable("user_payback_list", {
    id: int("id").primaryKey().autoincrement(),
    uid: varchar("uid", { length: 50 }).notNull(),
    exchangeName: varchar("exchange_name", { length: 50 }).notNull(),
    paybackAt: datetime("payback_at", { mode: "date" }).notNull(),
    amount: decimal("amount", { precision: 18, scale: 8 }).notNull(),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});
