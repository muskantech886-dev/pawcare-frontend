import { defineHandler } from "nitro";
import { createError, getRouterParam, readBody } from "h3";

import prisma from "../../../utils/prisma.js";
import { requireAdmin } from "../../../utils/requireAdmin.js";
import { createBlogSchema } from "../../../validators/blog.schema.js";
import { slugify } from "../../../utils/slugify.js";

export default defineHandler(async (event) => {
    await requireAdmin(event);

    const id = getRouterParam(event, "id");

    if (!id) {
        throw createError({
            statusCode: 400,
            statusMessage: "Blog ID is required.",
        });
    }

    const body = await readBody(event);
    const validation = createBlogSchema.safeParse(body);

    if (!validation.success) {
        throw createError({
            statusCode: 400,
            statusMessage: validation.error.issues[0].message,
        });
    }

    const data = validation.data;

    try {
        const blog = await prisma.blog.update({
            where: { id },
            data: {
                title: data.title,
                slug: slugify(data.title),
                excerpt: data.excerpt,
                content: data.content,
                coverImage: data.coverImage,
                status: data.status,
            },
        });

        return {
            success: true,
            data: blog,
        };
    } catch (error) {
        if (error.code === "P2025") {
            throw createError({
                statusCode: 404,
                statusMessage: "Blog not found.",
            });
        }

        if (error.code === "P2002") {
            throw createError({
                statusCode: 409,
                statusMessage: "A blog with this title already exists.",
            });
        }

        throw error;
    }
});