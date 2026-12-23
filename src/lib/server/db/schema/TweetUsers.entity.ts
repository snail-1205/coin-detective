import { mysqlTable, int, varchar, text, timestamp } from "drizzle-orm/mysql-core";

export const TweetUsers = mysqlTable("cd_tweet_users", {
    id: int("id").primaryKey().autoincrement(),
    username: varchar("username", { length: 200 }).notNull(),
    userId: text("user_id").notNull(),
    period: int("period").notNull(),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});
