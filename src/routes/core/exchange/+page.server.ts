import { getExchangeRequest } from "$lib/server/repository/exchange.repository";
import { formatDate } from "$lib/utils";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
    const user = locals.user;

    if (!user || !user.admin) throw new Error("접근 권한이 없습니다.");

    const list = await getExchangeRequest();

    return { list: list.map((data) => ({ ...data, createdAt: formatDate(data.createdAt) })) };
};
