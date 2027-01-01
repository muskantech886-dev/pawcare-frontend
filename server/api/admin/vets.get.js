
import { defineHandler } from "nitro";
import { createError } from "h3";

import prisma from "../../utils/prisma.js";
import { requireAdmin } from "../../utils/requireAdmin.js";

export default defineHandler(async (event) => {
    await requireAdmin(event);

    try {
        const vets = await prisma.vet.findMany({
            orderBy: {
                createdAt: "desc",
            },
        });

        return {
            success: true,
            data: vets,
        };
    } catch {
        throw createError({
            statusCode: 500,
            statusMessage: "Failed to fetch veterinarians.",
        });
    }
});
