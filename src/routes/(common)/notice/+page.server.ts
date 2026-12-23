import type { PageServerLoad } from "./$types";
import { getNotices } from "$lib/server/repository/notice.repository";
import { formatDate } from "$lib/utils";

export const load: PageServerLoad = async ({}) => {
    const notices = await getNotices();

    return { notices: notices.map((notice) => ({ ...notice, createdAt: formatDate(notice.createdAt) })) };
};
