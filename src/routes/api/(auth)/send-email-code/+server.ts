import type { RequestHandler } from "./$types";
import { isValidEmail, generateRandomCode, generateHexToken, isValidPassword } from "$lib/utils";
import { sendEmail } from "$lib/server/email";
import { createAuthEntry } from "$lib/server/auth-memory";
import { checkDuplicateEmail } from "$lib/server/repository/auth.repository";
import { insertLog } from "$lib/server/repository/log.repository";

const GOOGLE_RECAPTCHA_PRIVATE_KEY = process.env.GOOGLE_RECAPTCHA_PRIVATE_KEY!;

export const POST: RequestHandler = async (event) => {
    const data = await event.request.json();

    const { email, type } = data;

    const formData = new FormData();
    formData.append("secret", GOOGLE_RECAPTCHA_PRIVATE_KEY);
    formData.append("response", data["g-recaptcha-response"]);

    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
        method: "POST",
        body: formData,
    });

    const captchaResponse = await res.json();
    if (!captchaResponse.success) {
        insertLog(event, "send-email-code", { success: false, email, message: "캡차 인증에 실패했습니다." });
        return new Response(JSON.stringify({ success: false, message: "캡차 인증에 실패했습니다." }), {
            status: 401,
        });
    }

    if (!isValidEmail(email)) {
        insertLog(event, "send-email-code", { success: false, email, message: "잘못된 이메일 형식입니다." });
        return new Response(JSON.stringify({ success: false, message: "잘못된 이메일 형식입니다." }));
    }

    const isDuplicate = await checkDuplicateEmail(email);
    if (type == "create-account" && isDuplicate) {
        insertLog(event, "send-email-code", { success: false, email, message: "이미 해당 이메일로 가입한 계정이 존재합니다." });
        return new Response(JSON.stringify({ success: false, message: "이미 해당 이메일로 가입한 계정이 존재합니다." }));
    }
    if (type == "change-pw" && !isDuplicate) {
        insertLog(event, "send-email-code", { success: false, email, message: "해당 이메일의 계정을 찾을 수 없습니다." });
        return new Response(JSON.stringify({ success: false, message: "해당 이메일의 계정을 찾을 수 없습니다." }));
    }

    const code = generateRandomCode(6);
    await sendEmail(email, code);

    const authCode = generateHexToken(24);
    createAuthEntry(authCode, email, code);

    insertLog(event, "send-email-code", { success: true, email });

    return new Response(JSON.stringify({ success: true, authCode }));
};
