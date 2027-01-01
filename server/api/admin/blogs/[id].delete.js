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
            statusMessage: "Blog ID is required.",
        });
    }

    try {
        await prisma.blog.delete({
            where: { id },
        });

        return {
            success: true,
            message: "Blog deleted successfully.",
        };
    } catch (error) {
        if (error.code === "P2025") {
            throw createError({
                statusCode: 404,
                statusMessage: "Blog not found.",
            });
        }

        throw error;
    }
});