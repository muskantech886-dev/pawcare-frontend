
import { defineHandler } from "nitro";
import { createError, getRouterParam, readBody } from "h3";

import prisma from "../../../utils/prisma.js";
import { requireAdmin } from "../../../utils/requireAdmin.js";
import { slugify } from "../../../utils/slugify.js";
import { createServiceSchema } from "../../../validators/service.schema.js";

export default defineHandler(async (event) => {
    await requireAdmin(event);

    const id = getRouterParam(event, "id");
    const body = await readBody(event);

    if (!id) {
        throw createError({
            statusCode: 400,
            statusMessage: "Service ID is required.",
        });
    }

    const validation = createServiceSchema.safeParse(body);

    if (!validation.success) {
        throw createError({
            statusCode: 400,
            statusMessage: "Invalid service details.",
            data: validation.error.flatten(),
        });
    }

    const data = validation.data;
    const slug = slugify(data.title);

    if (!slug) {
        throw createError({
            statusCode: 400,
            statusMessage: "Invalid service title.",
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

        const service = await prisma.service.update({
            where: { id },
            data: {
                title: data.title,
                slug,
                shortDescription: data.shortDescription,
                description: data.description,
                highlights: data.highlights,
                price: data.price ?? null,
                duration: data.duration ?? null,
                image: data.image ?? null,
                isActive: data.isActive ?? true,
            },
        });

        return {
            success: true,
            message: "Service updated successfully.",
            data: {
                ...service,
                price: service.price?.toString() ?? null,
            },
        };
    } catch (error) {
        if (error.statusCode) throw error;

        if (error.code === "P2002") {
            throw createError({
                statusCode: 409,
                statusMessage: "A service with this title already exists.",
            });
        }

        throw createError({
            statusCode: 500,
            statusMessage: "Failed to update service.",
        });
    }
});
