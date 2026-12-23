import { mysqlTable, int, varchar, decimal, timestamp, unique, mysqlView } from "drizzle-orm/mysql-core";

export const UserExchange = mysqlTable(
    "user_exchange_list",
    {
        id: int("id").primaryKey().autoincrement(),

        email: varchar("email", { length: 50 }).default("0").notNull(),
        exchangeName: varchar("exchange_name", { length: 100 }).notNull(),
        uid: varchar("uid", { length: 100 }).notNull(),

        yesterdayPayback: decimal("yesterday_payback", { precision: 18, scale: 8, mode: "number" }).notNull().default(0),
        totalPayback: decimal("total_payback", { precision: 18, scale: 8, mode: "number" }).notNull().default(0),

        createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),

        updatedAt: timestamp("updated_at", { mode: "string" }).onUpdateNow(),

        status: varchar("status", { length: 50 }).notNull().default("pending"),
    },
    (table) => [unique("uniq_email_exchange").on(table.email, table.exchangeName)],
);
