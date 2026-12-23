import "dotenv/config";
import type { Handle } from "@sveltejs/kit";
import { jwtVerify } from "jose";
import { redis } from "$lib/server/db";

if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET 환경변수가 설정되지 않았습니다.");
const JWT_SECRET = process.env.JWT_SECRET;

export const handle: Handle = async ({ event, resolve }) => {
    const token = event.cookies.get("auth_token");
    try {
        if (token) {
            const decoded = await jwtVerify<JwtPayload>(token, new TextEncoder().encode(JWT_SECRET));

            const jti = decoded.payload.jti as string | undefined;
            if (!jti) throw new Error("no jti");

            const revoked = await redis.exists(`revoked:jti:${jti}`);
            if (revoked === 1) throw new Error("revoked");

            event.locals.user = decoded.payload;
        } else {
            event.locals.user = null;
        }
    } catch (error) {
        event.locals.user = null;
    }

    return resolve(event);
};
