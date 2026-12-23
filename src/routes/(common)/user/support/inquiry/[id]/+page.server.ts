import { getInquiryByUserId } from "$lib/server/repository/support.repository";
import { formatDate } from "$lib/utils";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params, locals }) => {
    const id = Number(params.id);
    const user = locals.user;

    if (!user) {
        throw new Error("Login Required");
    }

    const inquiry = await getInquiryByUserId(user.userId, id);

    if (!inquiry) throw new Error("The requested inquiry could not be found.");

    return { inquiry: { ...inquiry, created_at: formatDate(inquiry.createdAt) } };
};
