import { getChatMessageLogs, getHelps } from "$lib/server/repository/bot.repository";
import { formatDate } from "$lib/utils";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
    const user = locals.user;

    if (!user || !user.admin) throw new Error("접근 권한이 없습니다.");

    const [list, chatMessageLogs] = await Promise.all([getHelps(), getChatMessageLogs()]);

    return {
        list: list.map((help) => ({ ...help, updatedAt: formatDate(help.updatedAt), content: help.content ?? "" })),
        chatMessageLogs: chatMessageLogs.map((log) => ({ ...log, occurredAt: formatDate(log.occurredAt) })),
    };
};
