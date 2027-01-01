
import { defineHandler } from "nitro";
import { createError, getRouterParam } from "h3";

import prisma from "../../../utils/prisma.js";
import { requireAdmin } from "../../../utils/requireAdmin.js";

export default defineHandler(async (event) => {
    await requireAdmin(event);

    const id = getRouterParam(event, "id");

    if (!id) {
        throw createError({
            statusCode: 400,
            statusMessage: "Service ID is required.",
        });
    }

    try {
        const existing = await prisma.service.findUnique({
            where: { id },
        });

        if (!existing) {
            throw createError({
                statusCode: 404,
                statusMessage: "Service not found.",
            });
        }

        if (!existing.isActive) {
            return {
                success: true,
                message: "Service is already inactive.",
            };
        }

        await prisma.service.update({
            where: { id },
            data: { isActive: false },
        });

        return {
            success: true,
            message: "Service deactivated successfully.",
        };
    } catch (error) {
        if (error.statusCode) throw error;

        throw createError({
            statusCode: 500,
            statusMessage: "Failed to deactivate service.",
        });
    }
});
