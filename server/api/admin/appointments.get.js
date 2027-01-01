import { defineHandler } from "nitro";

import prisma from "../../utils/prisma.js";
import { requireAdmin } from "../../utils/requireAdmin.js";

export default defineHandler(async (event) => {
    await requireAdmin(event);

    const appointments = await prisma.appointment.findMany({
        include: {
            service: {
                select: {
                    id: true,
                    title: true,
                    price: true,
                    duration: true,
                },
            },
            vet: {
                select: {
                    id: true,
                    name: true,
                    designation: true,
                },
            },
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    return {
        success: true,
        data: appointments,
    };
});