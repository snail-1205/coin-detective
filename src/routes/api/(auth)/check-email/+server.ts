import type { RequestHandler } from "./$types";
import { isValidEmail } from "$lib/utils";
import { checkDuplicateEmail } from "$lib/server/repository/auth.repository";

export const POST: RequestHandler = async ({ request }) => {
    const { email } = await request.json();

    if (!isValidEmail(email)) {
        return new Response(JSON.stringify({ success: false, message: "잘못된 이메일 형식입니다." }));
    }

    const isDuplicate = await checkDuplicateEmail(email);
    if (isDuplicate) {
        return new Response(JSON.stringify({ success: false, message: "이미 해당 이메일로 가입한 계정이 존재합니다." }));
    }

    return new Response(JSON.stringify({ success: true, message: "사용 가능한 이메일입니다!" }));
};
