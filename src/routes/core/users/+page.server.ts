import { getUsers } from "$lib/server/repository/user.repository";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
    if (!locals.user?.admin) throw new Error("접근 권한이 없습니다.");

    const users = await getUsers();

    return { users };
};
