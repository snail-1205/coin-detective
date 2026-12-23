import { mysqlTable, text, timestamp } from "drizzle-orm/mysql-core";

export const AffiliateAuth = mysqlTable("affiliate_auth", {
    token: text("token"),
    updatedAt: timestamp("updated_at", { mode: "date" }).notNull().onUpdateNow(),
});
