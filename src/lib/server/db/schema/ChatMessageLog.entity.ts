import { mysqlTable, int, varchar, text, timestamp, mysqlEnum } from "drizzle-orm/mysql-core";

export const ChatMessageLog = mysqlTable("chat_message_log", {
    id: int("id").primaryKey().autoincrement(),
    channelId: varchar("channel_id", { length: 50 }).notNull(),
    room: int("room").notNull(),
    nickname: varchar("nickname", { length: 255 }),
    eventType: mysqlEnum("event_type", ["deleted", "modified"]).notNull(),
    previousContent: text("previous_content"),
    newContent: text("new_content"),
    occurredAt: timestamp("occurred_at", { mode: "date" }).notNull().defaultNow(),
});
