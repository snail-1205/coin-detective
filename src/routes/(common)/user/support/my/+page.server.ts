import { getInquirysByUserId } from "$lib/server/repository/support.repository";
import { formatDate } from "$lib/utils";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
    const user = locals.user;

    if (!user) throw new Error("Login Required");

    const inquiries = await getInquirysByUserId(user.userId);

    return { inquiries: inquiries.map((inquiry) => ({ ...inquiry, createdAt: formatDate(inquiry.createdAt) })) };
};
