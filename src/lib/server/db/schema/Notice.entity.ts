import { mysqlTable, int, varchar, mediumtext, timestamp } from "drizzle-orm/mysql-core";

export const Notice = mysqlTable("cd_notice", {
    id: int("id").primaryKey().autoincrement(),

    title: varchar("title", { length: 255 }).notNull(),
    tag: varchar("tag", { length: 50 }).notNull().default("일반"),
    content: mediumtext("content").notNull(),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});
