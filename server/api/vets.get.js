import { defineHandler } from "nitro";
import prisma from "../utils/prisma.js";

export default defineHandler(async () => {
    const vets = await prisma.vet.findMany({
        where: {
            isActive: true,
        },
        orderBy: {
            createdAt: "asc",
        },
        select: {
            id: true,
            name: true,
            slug: true,
            designation: true,
            biography: true,
            experience: true,
            image: true,
        },
    });

    return {
        success: true,
        data: vets,
    }
});