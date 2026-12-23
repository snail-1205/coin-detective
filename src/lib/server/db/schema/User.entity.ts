import { mysqlTable, int, varchar, decimal, datetime, timestamp, unique, mediumtext } from "drizzle-orm/mysql-core";

export const User = mysqlTable("cd_users", {
    userId: int("userId").primaryKey().autoincrement(),

    email: varchar("email", { length: 100 }).notNull(),
    password: varchar("password", { length: 100 }).notNull(),
    role: varchar("role", { length: 50 }).notNull(),
    nickname: mediumtext("nickname").notNull(),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "string" }).onUpdateNow(),
});
