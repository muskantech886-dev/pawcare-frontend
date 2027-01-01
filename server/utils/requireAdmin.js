
import { getCookie, createError } from "h3";
import { verifyAdminToken } from "./auth.js";

export async function requireAdmin(event) {
    const token = getCookie(event, "pawcare_admin_session");

    if (!token) {
        throw createError({
            statusCode: 401,
            statusMessage: "Authentication required",
        });
    }

    const admin = await verifyAdminToken(token);

    if (!admin) {
        throw createError({
            statusCode: 401,
            statusMessage: "Invalid or expired session",
        });
    }

    return admin;
}
