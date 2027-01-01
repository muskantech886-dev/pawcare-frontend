
import { defineHandler } from "nitro";
import { createError, getRouterParam, readBody } from "h3";

import prisma from "../../../utils/prisma.js";
import { requireAdmin } from "../../../utils/requireAdmin.js";
import { createVetSchema } from "../../../validators/vet.schema.js";

export default defineHandler(async (event) => {
    await requireAdmin(event);

    const id = getRouterParam(event, "id");

    if (!id) {
        throw createError({
            statusCode: 400,
            statusMessage: "Veterinarian ID is required.",
        });
    }

    const body = await readBody(event);
    const validation = createVetSchema.safeParse(body);

    if (!validation.success) {
        throw createError({
            statusCode: 400,
            statusMessage: "Invalid veterinarian details.",
            data: validation.error.flatten(),
        });
    }

    const data = validation.data;

    try {
        const existing = await prisma.vet.findUnique({
            where: { id },
        });

        if (!existing) {
            throw createError({
                statusCode: 404,
                statusMessage: "Veterinarian not found.",
            });
        }

        const vet = await prisma.vet.update({
            where: { id },
            data: {
                name: data.name,
                designation: data.designation ?? null,
                biography: data.biography ?? null,
                image: data.image ?? null,
                isActive: data.isActive ?? true,
            },
        });

        return {
            success: true,
            message: "Veterinarian updated successfully.",
            data: vet,
        };
    } catch (error) {
        if (error.statusCode) throw error;

        throw createError({
            statusCode: 500,
            statusMessage: "Failed to update veterinarian.",
        });
    }
});
