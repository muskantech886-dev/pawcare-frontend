import { defineHandler } from "nitro";
import { createError, readBody } from "h3";

import prisma from "../../utils/prisma.js";
import { requireAdmin } from "../../utils/requireAdmin.js";
import { createBlogSchema } from "../../validators/blog.schema.js";
import { slugify } from "../../utils/slugify.js";

export default defineHandler(async (event) => {
    await requireAdmin(event);

    const body = await readBody(event);
    const validation = createBlogSchema.safeParse(body);

    if (!validation.success) {
        throw createError({
            statusCode: 400,
            statusMessage: validation.error.issues[0].message,
        });
    }

    const data = validation.data;

    const slug = slugify(data.title);

    try {
        const blog = await prisma.blog.create({
            data: {
                title: data.title,
                slug,
                excerpt: data.excerpt,
                content: data.content,
                coverImage: data.coverImage,
                status: data.status || "DRAFT",
            },
        });

        return {
            success: true,
            data: blog,
        };
    } catch (error) {
        if (error.code === "P2002") {
            throw createError({
                statusCode: 409,
                statusMessage: "A blog with this title already exists.",
            });
        }

        throw error;
    }
});