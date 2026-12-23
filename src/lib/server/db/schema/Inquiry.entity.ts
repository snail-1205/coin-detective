import { mysqlTable, int, varchar, timestamp, mediumtext, longtext } from "drizzle-orm/mysql-core";

export const Inquiry = mysqlTable("cd_inquiry", {
    id: int("id").primaryKey().autoincrement(),
    userId: int("userId").notNull(),
    title: mediumtext("title").notNull(),
    message: longtext("message").notNull(),
    status: varchar("status", { length: 50 }).default("대기 중"),
    response: mediumtext("response"),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).notNull().onUpdateNow(),
});
