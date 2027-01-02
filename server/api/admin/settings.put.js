
import { defineHandler } from "nitro";
import { readBody, createError } from "h3";

import prisma from "../../utils/prisma.js";
import { requireAdmin } from "../../utils/requireAdmin.js";
import { updateSettingsSchema } from "../../validators/settings.schema.js";

export default defineHandler(async (event) => {
    await requireAdmin(event);

    const body = await readBody(event);
    const validation = updateSettingsSchema.safeParse(body);

    if (!validation.success) {
        throw createError({
            statusCode: 400,
            statusMessage: validation.error.issues[0].message,
        });
    }

    const settings = await prisma.siteSettings.upsert({
        where: { id: "default" },
        update: validation.data,
        create: {
            id: "default",
            ...validation.data,
        },
    });

    return {
        success: true,
        message: "Settings updated successfully.",
        data: settings,
    };
});
