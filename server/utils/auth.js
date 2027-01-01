
import { SignJWT, jwtVerify } from "jose";

const SESSION_DURATION = 60 * 60 * 8; // 8 hours

function getSecret() {
    const secret = process.env.ADMIN_SESSION_SECRET;

    if (!secret || secret.length < 32) {
        throw new Error("ADMIN_SESSION_SECRET is missing or invalid");
    }

    return new TextEncoder().encode(secret);
}

export async function createAdminToken(adminId) {
    return new SignJWT({
        role: "admin",
    })
        .setProtectedHeader({ alg: "HS256" })
        .setSubject(adminId)
        .setIssuedAt()
        .setExpirationTime(`${SESSION_DURATION}s`)
        .sign(getSecret());
}

export async function verifyAdminToken(token) {
    try {
        const { payload } = await jwtVerify(token, getSecret(), {
            algorithms: ["HS256"],
        });

        if (!payload.sub || payload.role !== "admin") {
            return null;
        }

        return {
            id: payload.sub,
            role: payload.role,
        };
    } catch {
        return null;
    }
}

export const ADMIN_COOKIE_OPTIONS = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_DURATION,
};
