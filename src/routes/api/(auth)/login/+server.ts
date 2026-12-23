import { loginAccount } from "$lib/server/repository/auth.repository";
import { insertLog } from "$lib/server/repository/log.repository";
import type { RequestHandler } from "./$types";

import { SignJWT } from "jose";

const JWT_SECRET = process.env.JWT_SECRET!;
const GOOGLE_RECAPTCHA_PRIVATE_KEY = process.env.GOOGLE_RECAPTCHA_PRIVATE_KEY!;

export const POST: RequestHandler = async (event) => {
    const data = await event.request.json();
    const { email, password } = data;

    const formData = new FormData();
    formData.append("secret", GOOGLE_RECAPTCHA_PRIVATE_KEY);
    formData.append("response", data["g-recaptcha-response"]);

    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
        method: "POST",
        body: formData,
    });

    const captchaResponse = await res.json();
    if (!captchaResponse.success) {
        insertLog(event, "sign-in", { success: false, message: "캡차 인증에 실패했습니다." });
        return new Response(JSON.stringify({ success: false, message: "캡차 인증에 실패했습니다." }), {
            status: 401,
        });
    }

    const result = await loginAccount(email, password);

    if (!result.success) {
        insertLog(event, "sign-in", { success: false, message: "아이디 혹은 비밀번호가 일치하지 않습니다." });
        return new Response(JSON.stringify({ success: false, message: "아이디 혹은 비밀번호가 일치하지 않습니다." }), {
            status: 401,
        });
    }

    const jti = crypto.randomUUID();

    const token = await new SignJWT({ email, userId: result.userId, admin: result.role == "admin" })
        .setJti(jti)
        .setProtectedHeader({ alg: "HS256" })
        .setExpirationTime("7d")
        .sign(new TextEncoder().encode(JWT_SECRET));

    event.cookies.set("auth_token", token, {
        httpOnly: true,
        path: "/",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7,
    });

    insertLog(event, "sign-in", { success: true, email });

    return new Response(JSON.stringify({ success: true }), { status: 200 });
};
