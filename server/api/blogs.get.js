
import { defineHandler } from "nitro";
import prisma from "../utils/prisma.js";

export default defineHandler(async () => {
    const blogs = await prisma.blog.findMany({
        where: {
            status: "PUBLISHED",
        },
        orderBy: {
            createdAt: "desc",
        },
        select: {
            id: true,
            title: true,
            slug: true,
            excerpt: true,
            coverImage: true,
            createdAt: true,
        },
    });

    return {
        success: true,
        data: blogs,
    };
});
