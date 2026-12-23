import { mysqlTable, int, text, timestamp } from "drizzle-orm/mysql-core";

export const Todo = mysqlTable("cd_todo", {
    id: int("id").primaryKey().autoincrement(),
    title: text("title"),
    checked: int("checked").default(0),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});
