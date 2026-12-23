import { db } from "$lib/server/db/connect";
import { Inquiry } from "$lib/server/db/schema";
import { getInquiryById } from "$lib/server/repository/support.repository";
import { formatDate } from "$lib/utils";
import { eq } from "drizzle-orm";
import type { PageServerLoad, Actions } from "./$types";

export const load: PageServerLoad = async ({ params, locals }) => {
    const user = locals.user;

    if (!user || !user.admin) {
        throw new Error("접근 권한이 없습니다.");
    }

    const id = Number(params.id);

    const inquiry = await getInquiryById(id);

    if (!inquiry) throw new Error("문의 내역을 찾을 수 없습니다.");

    return { inquiry: { ...inquiry, created_at: formatDate(inquiry.createdAt) } };
};

export const actions: Actions = {
    default: async ({ request, params, locals }) => {
        const user = locals.user;
        if (!user || !user.admin) throw new Error("접근 권한이 없습니다.");

        const data = await request.formData();
        const response = data.get("response")?.toString().trim();

        if (!response) return { success: false, error: "답변 내용을 입력해주세요." };

        const id = Number(params.id);

        const [result] = await db.update(Inquiry).set({ response, status: "답변 완료" }).where(eq(Inquiry.id, id));

        return { success: result.affectedRows > 0 };
    },
};
