import { defineHandler } from "nitro";

import prisma from "../../utils/prisma.js";
import { requireAdmin } from "../../utils/requireAdmin.js";

export default defineHandler(async (event) => {
    await requireAdmin(event);

    const blogs = await prisma.blog.findMany({
        orderBy: {
            createdAt: "desc",
        },
    });

    return {
        success: true,
        data: blogs,
    };
});