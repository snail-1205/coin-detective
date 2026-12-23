type AuthEntry = { email: string; code: string; expiresAt: number; attempts: number };

const CODE_TTL_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;

export const authList = new Map<string, AuthEntry>();

function sweepExpired() {
    const now = Date.now();
    for (const [key, entry] of authList) {
        if (entry.expiresAt < now) authList.delete(key);
    }
}

export function createAuthEntry(authCode: string, email: string, code: string) {
    sweepExpired();
    authList.set(authCode, { email, code, expiresAt: Date.now() + CODE_TTL_MS, attempts: 0 });
}

export type VerifyResult = { ok: true; email: string } | { ok: false; reason: "not_found" | "expired" | "mismatch" };

export function verifyAuthEntry(authCode: string, code: string): VerifyResult {
    const stored = authList.get(authCode);
    if (!stored) return { ok: false, reason: "not_found" };

    if (stored.expiresAt < Date.now()) {
        authList.delete(authCode);
        return { ok: false, reason: "expired" };
    }

    if (stored.code !== code) {
        stored.attempts++;
        if (stored.attempts >= MAX_ATTEMPTS) authList.delete(authCode);
        return { ok: false, reason: "mismatch" };
    }

    return { ok: true, email: stored.email };
}
