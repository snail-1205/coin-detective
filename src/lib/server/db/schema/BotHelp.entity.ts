import { mysqlTable, int, varchar, text, timestamp } from "drizzle-orm/mysql-core";

export const BotHelp = mysqlTable("bot_help", {
    id: int("id").primaryKey().autoincrement(),
    title: varchar("title", { length: 255 }).notNull(),
    content: text("content"),
    updatedAt: timestamp("updated_at", { mode: "date" }).notNull().onUpdateNow(),
});
