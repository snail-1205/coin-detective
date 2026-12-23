import { error } from "@sveltejs/kit";
import type { LayoutServerLoad } from "./$types";

export const load: LayoutServerLoad = async ({ locals }) => {
    if (!locals.user?.admin) throw error(404, "Not Found");

    return {
        user: locals.user,
    };
};
