import { defineHandler } from "nitro";
import prisma from "../utils/prisma.js";

export default defineHandler(async () => {
    const services = await prisma.service.findMany({
        where: {
            isActive: true,
        },
        orderBy: {
            createdAt: "asc",
        },
        select: {
            id: true,
            title: true,
            slug: true,
            category: true,
            shortDescription: true,
            description: true,
            highlights: true,
            image: true,
            price: true,
            duration: true,
        },
    });

    return {
        success: true,
        data: services,
    };
});