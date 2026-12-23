import { db, AffiliateAuth } from "../db";

export async function getAuthUpdated() {
    const result = await db.select({ updatedAt: AffiliateAuth.updatedAt }).from(AffiliateAuth).limit(1);
    return result[0];
}

export async function saveAuthToken({ token }: { token: string }) {
    const [result] = await db.update(AffiliateAuth).set({ token });

    return { success: result.affectedRows > 0 };
}
