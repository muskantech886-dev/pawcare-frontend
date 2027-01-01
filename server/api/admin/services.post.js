
import { defineHandler } from "nitro";
import { readBody, createError } from "h3";
import { Prisma } from "../../../generated/prisma/client";

import prisma from "../../utils/prisma.js";
import { requireAdmin } from "../../utils/requireAdmin.js";
import { slugify } from "../../utils/slugify.js";
import { createServiceSchema } from "../../validators/service.schema.js";

export default defineHandler(async (event) => {
    await requireAdmin(event);

    const body = await readBody(event);
    const validation = createServiceSchema.safeParse(body);

    if (!validation.success) {
        throw createError({
            statusCode: 400,
            statusMessage: "Invalid service details",
            data: validation.error.flatten(),
        });
    }

    const data = validation.data;
    const baseSlug = slugify(data.title);

    if (!baseSlug) {
        throw createError({
            statusCode: 400,
            statusMessage: "Service title cannot generate a valid slug",
        });
    }

    try {
        const service = await prisma.service.create({
            data: {
                title: data.title,
                slug: baseSlug,
                shortDescription: data.shortDescription,
                description: data.description,
                highlights: data.highlights,
                price: data.price ?? null,
                duration: data.duration ?? null,
                image: data.image || null,
                isActive: data.isActive ?? true,
            },
        });

        return {
            success: true,
            message: "Service created successfully",
            data: {
                ...service,
                price: service.price?.toString() ?? null,
            },
        };
    } catch (error) {
        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002"
        ) {
            throw createError({
                statusCode: 409,
                statusMessage: "A service with this title already exists",
            });
        }

        throw createError({
            statusCode: 500,
            statusMessage: "Failed to create service",
        });
    }
});
