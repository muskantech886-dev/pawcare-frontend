
import { defineHandler } from "nitro";
import { readBody, createError, setCookie } from "h3";
import bcrypt from "bcryptjs";

import prisma from "../../utils/prisma.js";
import { createAdminToken, ADMIN_COOKIE_OPTIONS } from "../../utils/auth.js";

export default defineHandler(async (event) => {
    const body = await readBody(event);

    const email =
        typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

    const password =
        typeof body?.password === "string" ? body.password : "";

    if (!email || !password || email.length > 255 || password.length > 128) {
        throw createError({
            statusCode: 400,
            statusMessage: "Please enter a valid email and password",
        });
    }

    const admin = await prisma.admin.findUnique({
        where: { email },
        select: {
            id: true,
            email: true,
            passwordHash: true,
        },
    });

    console.log(admin)

    const isValid = admin
        ? await bcrypt.compare(password, admin.passwordHash)
        : false;

    if (!isValid) {
        throw createError({
            statusCode: 401,
            statusMessage: "Invalid email or password",
        });
    }

    const token = await createAdminToken(admin.id);

    setCookie(event, "pawcare_admin_session", token, ADMIN_COOKIE_OPTIONS);

    return {
        success: true,
        message: "Login successful",
        data: {
            id: admin.id,
            email: admin.email,
        },
    };
});
