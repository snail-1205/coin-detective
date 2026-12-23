import { and, desc, eq, gte, lte, like, sql } from "drizzle-orm";
import { db, BotHelp, ChatMessageLog, EntranceLog } from "../db";
import moment from "moment-timezone";

export async function setHelp(id: number, content: string) {
    const result = await db.update(BotHelp).set({ content }).where(eq(BotHelp.id, id));

    return { success: result[0].affectedRows > 0 };
}

export async function getHelps() {
    return db.select().from(BotHelp);
}

export async function getChatMessageLogs(limit = 50) {
    return db.select().from(ChatMessageLog).orderBy(desc(ChatMessageLog.occurredAt)).limit(limit);
}

export async function getEntranceLogs(opts: {
    page?: number;
    limit?: number;
    room?: number;
    eventType?: "join" | "leave";
    search?: string;
}) {
    const { page = 1, limit = 50, room, eventType, search } = opts;

    const conditions = [];
    if (room) conditions.push(eq(EntranceLog.room, room));
    if (eventType) conditions.push(eq(EntranceLog.eventType, eventType));
    if (search) conditions.push(like(EntranceLog.nickname, `%${search}%`));

    const pageNum = Math.max(1, page);
    const limitNum = Math.min(200, Math.max(1, limit));

    return db
        .select()
        .from(EntranceLog)
        .where(conditions.length > 0 ? and(...conditions) : undefined)
        .orderBy(desc(EntranceLog.occurredAt))
        .limit(limitNum)
        .offset((pageNum - 1) * limitNum);
}

export async function getEntranceSummary(date?: string) {
    const day = date ? moment.tz(date, "Asia/Seoul") : moment().tz("Asia/Seoul");
    const start = day.clone().startOf("day").toDate();
    const end = day.clone().endOf("day").toDate();

    const rows = await db
        .select()
        .from(EntranceLog)
        .where(and(gte(EntranceLog.occurredAt, start), lte(EntranceLog.occurredAt, end)));

    const join = rows.filter((r) => r.eventType === "join").length;
    const leave = rows.filter((r) => r.eventType === "leave").length;

    return { date: day.format("YYYY-MM-DD"), join, leave, net: join - leave };
}

export async function getEntranceTrend(days = 14) {
    const end = moment.tz("Asia/Seoul").endOf("day").toDate();
    const start = moment
        .tz("Asia/Seoul")
        .subtract(days - 1, "days")
        .startOf("day")
        .toDate();

    const rows = await db
        .select({
            date: sql<string>`DATE(${EntranceLog.occurredAt})`.as("date"),
            eventType: EntranceLog.eventType,
            count: sql<number>`COUNT(*)`.as("count"),
        })
        .from(EntranceLog)
        .where(and(gte(EntranceLog.occurredAt, start), lte(EntranceLog.occurredAt, end)))
        .groupBy(sql`DATE(${EntranceLog.occurredAt})`, EntranceLog.eventType);

    const byDate = new Map<string, { date: string; join: number; leave: number }>();
    for (let i = 0; i < days; i++) {
        const date = moment.tz("Asia/Seoul").subtract(days - 1 - i, "days").format("YYYY-MM-DD");
        byDate.set(date, { date, join: 0, leave: 0 });
    }
    for (const row of rows) {
        const entry = byDate.get(row.date);
        if (!entry) continue;
        if (row.eventType === "join") entry.join = Number(row.count);
        else entry.leave = Number(row.count);
    }

    return Array.from(byDate.values());
}
