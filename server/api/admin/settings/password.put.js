
import { defineHandler } from "nitro";
import { readBody, createError } from "h3";
import bcrypt from "bcryptjs";

import prisma from "../../../utils/prisma.js";
import { requireAdmin } from "../../../utils/requireAdmin.js";
import { changePasswordSchema } from "../../../validators/settings.schema.js";

export default defineHandler(async (event) => {
    const admin = await requireAdmin(event);

    const body = await readBody(event);
    const validation = changePasswordSchema.safeParse(body);

    if (!validation.success) {
        throw createError({
            statusCode: 400,
            statusMessage: validation.error.issues[0].message,
        });
    }

    const { currentPassword, newPassword } = validation.data;

    const isValid = await bcrypt.compare(
        currentPassword,
        admin.passwordHash
    );

    if (!isValid) {
        throw createError({
            statusCode: 400,
            statusMessage: "Current password is incorrect.",
        });
    }

    const passwordHash = await bcrypt.hash(newPassword, 12);

    await prisma.admin.update({
        where: { id: admin.id },
        data: { passwordHash },
    });

    return {
        success: true,
        message: "Password changed successfully.",
    };
});
