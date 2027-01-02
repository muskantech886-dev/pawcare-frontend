
import { defineHandler } from "nitro";
import { getRouterParam, createError } from "h3";

import prisma from "../../utils/prisma.js";

export default defineHandler(async (event) => {
    const id = getRouterParam(event, "id");

    if (!id) {
        throw createError({
            statusCode: 400,
            statusMessage: "Blog ID is required.",
        });
    }


    const blog = await prisma.blog.findUnique({
        where: { id },
        select: {
            id: true,
            title: true,
            slug: true,
            excerpt: true,
            content: true,
            coverImage: true,
            status: true,
            createdAt: true,
        },
    });


    if (!blog || blog.status !== "PUBLISHED") {
        throw createError({
            statusCode: 404,
            statusMessage: "Blog not found.",
        });
    }

    return {
        success: true,
        data: blog,
    };
});
