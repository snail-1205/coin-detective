import { json, type RequestHandler } from "@sveltejs/kit";
import { getRecentPayback } from "$lib/server/repository/exchange.repository";
import moment from "moment";

export const GET: RequestHandler = async ({}) => {
    try {
        const paybacks = await getRecentPayback();

        const data = paybacks.map((payback) => ({
            exchange: payback.exchangeName,
            uid: blurUid(payback.uid),
            date: moment(payback.paybackAt).utc().format("YYYY/MM/DD"),
            amount: `${(+payback.amount).toFixed(1)}USDT`,
        }));

        return json({ success: true, data });
    } catch (err) {
        console.error("거래소 요청 조회 오류:", err);
        return json({ message: "서버 오류가 발생했습니다." }, { status: 500 });
    }
};

function blurUid(uid: string) {
    const arr = Array.from(uid);

    for (const idx in Array.from({ length: 4 })) {
        arr[+idx] = "*";
    }

    return arr.join("");
}
