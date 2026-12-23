import { formatDate } from "$lib/utils";
import type { PageServerLoad } from "./$types";
import { getInquirys } from "$lib/server/repository/support.repository";

export const load: PageServerLoad = async ({ locals }) => {
    const user = locals.user;

    if (!user || !user.admin) throw new Error("접근 권한이 없습니다.");

    const inquiries = await getInquirys();

    return { inquiries: inquiries.map((inquiry) => ({ ...inquiry, createdAt: formatDate(inquiry.createdAt) })) };
};
