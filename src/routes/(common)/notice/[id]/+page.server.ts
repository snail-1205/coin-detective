import type { PageServerLoad } from "./$types";
import { getNotice } from "$lib/server/repository/notice.repository";
import { formatDate } from "$lib/utils";

export const load: PageServerLoad = async ({ params }) => {
    const id = Number(params.id);
    const notice = await getNotice(id);

    return { notice: { ...notice, createdAt: formatDate(notice.createdAt) } };
};
