import type { RequestHandler } from "./$types";
import { jwtVerify } from "jose";
import { redis } from "$lib/server/db";
import { insertLog } from "$lib/server/repository/log.repository";

export const POST: RequestHandler = async (event) => {
    const token = event.cookies.get("auth_token");
    if (token) {
        try {
            const decoded = await jwtVerify<JwtPayload>(token, new TextEncoder().encode(process.env.JWT_SECRET));

            const exp = decoded.payload.exp!; //
            const now = Math.floor(Date.now() / 1000);
            const ttlSeconds = exp - now;

            insertLog(event, "logout", { userId: decoded.payload.userId });
            await redis.set(`revoked:jti:${decoded.payload.jti}`, 1, { EX: ttlSeconds, NX: true });
        } catch (error) {}
    }

    // auth_token 쿠키 삭제
    event.cookies.delete("auth_token", {
        path: "/", // 쿠키 생성 시의 path와 반드시 일치해야 함
    });
    return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
    });
};
