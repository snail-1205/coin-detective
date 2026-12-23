import { getUserInfo } from "$lib/server/repository/auth.repository";
import { getUserExchange, getUserPayback } from "$lib/server/repository/exchange.repository";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
    const user = locals.user;

    if (!user) throw new Error("login required");

    const exchanges = await getUserExchange({ email: user.email });
    const userInfo = await getUserInfo(user.userId);
    const userPayback = await getUserPayback({ email: user.email });

    return { exchanges, userInfo, userPayback };
};
