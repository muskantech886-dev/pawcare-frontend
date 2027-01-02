
import { getCookie, createError } from "h3";
import { verifyAdminToken } from "./auth.js";
import prisma from "./prisma.js";

export async function requireAdmin(event) {
    const token = getCookie(event, "pawcare_admin_session");

    if (!token) {
        throw createError({
            statusCode: 401,
            statusMessage: "Authentication required",
        });
    }

    const session = await verifyAdminToken(token);

    if (!session) {
        throw createError({
            statusCode: 401,
            statusMessage: "Invalid or expired session",
        });
    }

    const admin = await prisma.admin.findUnique({
        where: { id: session.id },
    });

    if (!admin) {
        throw createError({
            statusCode: 401,
            statusMessage: "Admin account not found",
        });
    }

    return admin;
}
