import { mysqlTable, int, varchar, mysqlEnum, timestamp } from "drizzle-orm/mysql-core";

export const EntranceLog = mysqlTable("entrance_log", {
    id: int("id").primaryKey().autoincrement(),
    channelId: varchar("channel_id", { length: 50 }).notNull(),
    room: int("room").notNull(),
    userId: varchar("user_id", { length: 50 }).notNull(),
    nickname: varchar("nickname", { length: 255 }),
    eventType: mysqlEnum("event_type", ["join", "leave"]).notNull(),
    occurredAt: timestamp("occurred_at", { mode: "date" }).notNull().defaultNow(),
});
