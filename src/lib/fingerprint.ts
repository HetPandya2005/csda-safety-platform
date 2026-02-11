import { headers } from "next/headers";
import crypto from "crypto";

/**
 * Generates a stable hash for an anonymous user based on their request headers.
 * This is a best-effort fingerprinting for rate limiting and trust scoring.
 * It is NOT a secure authentication mechanism.
 */
export async function getDeviceHash(): Promise<string> {
    const headersList = await headers();
    const userAgent = headersList.get("user-agent") || "unknown-ua";
    const acceptLanguage = headersList.get("accept-language") || "unknown-lang";
    const ip = headersList.get("x-forwarded-for") || "unknown-ip";
    // Note: In local dev, IP might be ::1 or 127.0.0.1. 
    // In production (Vercel), x-forwarded-for works reliably.

    // We add a salt to prevent rainbow table attacks, but it should be stable enough 
    // to track the user across sessions if we want persistence. 
    // For strictly anonymous temporary reporting, we might rotate this salt daily.
    // For now, we use a fixed app-level salt.
    const APP_SALT = process.env.FINGERPRINT_SALT || "default-safety-app-salt";

    const rawString = `${userAgent}|${acceptLanguage}|${ip}|${APP_SALT}`;

    return crypto.createHash("sha256").update(rawString).digest("hex");
}
