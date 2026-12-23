import type { PageServerLoad } from "./$types";
import { error } from "@sveltejs/kit";
import { getNotice } from "$lib/server/repository/notice.repository";
import { formatDate } from "$lib/utils";

export const load: PageServerLoad = async ({ params, locals }) => {
    if (!locals.user?.admin) throw error(404, "Not Found");

    const id = Number(params.id);
    const notice = await getNotice(id);

    return { notice: { ...notice, createdAt: formatDate(notice.createdAt) } };
};
