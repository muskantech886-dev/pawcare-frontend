
import { defineHandler } from "nitro";
import { readBody, createError } from "h3";

import prisma from "../../utils/prisma.js";
import { requireAdmin } from "../../utils/requireAdmin.js";
import { createVetSchema } from "../../validators/vet.schema.js";

export default defineHandler(async (event) => {
    await requireAdmin(event);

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
        const vet = await prisma.vet.create({
            data: {
                name: data.name,
                designation: data.designation || null,
                biography: data.biography || null,
                image: data.image || null,
                isActive: data.isActive ?? true,
            },
        });

        return {
            success: true,
            message: "Veterinarian created successfully.",
            data: vet,
        };
    } catch {
        throw createError({
            statusCode: 500,
            statusMessage: "Failed to create veterinarian.",
        });
    }
});
