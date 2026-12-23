import moment from "moment-timezone";

export function insertPlusBetween(arr: string[], separator: string = "+") {
    if (arr.length <= 1) return arr;

    const result: string[] = [];
    arr.forEach((item, idx) => {
        result.push(item);
        if (idx < arr.length - 1) result.push(separator);
    });
    return result;
}

export function isValidEmail(email: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidNickname(nickname: string) {
    const trimmed = nickname.trim();

    if (trimmed.length < 2 || trimmed.length > 16) {
        return false;
    }

    const nicknameRegex = /^[a-zA-Z0-9가-힣_]+$/;
    if (!nicknameRegex.test(trimmed)) {
        return false;
    }

    if (/^[0-9]/.test(trimmed)) {
        return false;
    }

    return true;
}

export function isValidPassword(password: string) {
    return password.length >= 8 && password.length <= 20 && /[a-zA-Z]/.test(password) && /[0-9]/.test(password);
}

export function generateRandomCode(length = 6): string {
    const digits = crypto.getRandomValues(new Uint8Array(length));
    return Array.from(digits, (b) => (b % 10).toString()).join("");
}

export function generateHexToken(length = 24): string {
    const hex = [...crypto.getRandomValues(new Uint8Array(length))].map((b) => b.toString(16).padStart(2, "0")).join("");
    return hex;
}

export function formatDate(dateObj: Date): string {
    return moment(dateObj).utc().format("YYYY-MM-DD HH:mm:ss");
}

export function formatUtcDate(dateObj: Date): string {
    return moment(dateObj).tz("Asia/Seoul").format("YYYY-MM-DD HH:mm:ss");
}
