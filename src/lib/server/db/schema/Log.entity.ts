import { mysqlTable, serial, timestamp, varchar, text, mysqlEnum, json } from "drizzle-orm/mysql-core";

export const Log = mysqlTable("cd_log", {
    id: serial("id").primaryKey().autoincrement(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    eventType: varchar("event_type", { length: 45 }),
    metadata: json("metadata").$type<Record<string, any>>(),
    ipAddr: varchar("ip_addr", { length: 45 }),
    userAgent: text("user_agent"),
});
