import { insertInquiry } from "$lib/server/repository/support.repository";
import type { Actions } from "./$types";

export const actions: Actions = {
    default: async ({ request, locals }) => {
        const data = await request.formData();
        const title = data.get("title")?.toString().trim();
        const message = data.get("message")?.toString().trim();

        if (!title || !message) {
            return { success: false, error: "Please fill in all required fields." };
        }

        const user = locals.user;
        if (!user) {
            return { success: false, error: "User information not found." };
        }

        const { insertId } = await insertInquiry({
            userId: user.userId,
            title,
            message,
        });

        return { success: !!insertId };
    },
};
