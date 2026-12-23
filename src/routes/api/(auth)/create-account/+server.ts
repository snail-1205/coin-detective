import type { RequestHandler } from "./$types";
import { authList, verifyAuthEntry } from "$lib/server/auth-memory";
import { createAccount } from "$lib/server/repository/auth.repository";
import bcrypt from "bcrypt";
import { isValidPassword } from "$lib/utils";
import { insertLog } from "$lib/server/repository/log.repository";

export const POST: RequestHandler = async (event) => {
    const { authCode, password, nickname, code } = await event.request.json();

    const result = verifyAuthEntry(authCode, code);
    if (!result.ok) {
        const message = result.reason === "expired" ? "인증이 만료되었습니다." : "코드가 올바르지 않습니다.";
        insertLog(event, "create-account", { success: false, message });
        return new Response(JSON.stringify({ success: false, message }));
    }

    if (!isValidPassword(password)) {
        insertLog(event, "create-account", { success: false, message: "잘못된 비밀번호 형식입니다." });
        return new Response(JSON.stringify({ success: false, message: "잘못된 비밀번호 형식입니다." }));
    }

    const saltRounds = 10;

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const { userId } = await createAccount({
        password: hashedPassword,
        email: result.email,
        role: "user",
        nickname,
    });
    authList.delete(authCode);
    insertLog(event, "create-account", { success: true, userId });
    return new Response(JSON.stringify({ success: true, userId }));
};
