import { defineHandler } from "nitro";
import prisma from "../../utils/prisma.js";
import { createError } from "h3";

export default defineHandler(async (event) => {
    try {
        const [
            totalAppointments,
            pendingAppointments,
            completedAppointments,
            totalServices,
            recentAppointments,
        ] = await Promise.all([
            prisma.appointment.count(),

            prisma.appointment.count({
                where: {
                    status: "PENDING",
                },
            }),

            prisma.appointment.count({
                where: {
                    status: "COMPLETED",
                },
            }),

            prisma.service.count(),

            prisma.appointment.findMany({
                take: 5,
                orderBy: {
                    createdAt: "desc",
                },
                include: {
                    service: {
                        select: {
                            title: true,
                        },
                    },
                    vet: {
                        select: {
                            name: true,
                        },
                    },
                },
            }),
        ]);

        return {
            success: true,
            data: {
                stats: {
                    totalAppointments,
                    pendingAppointments,
                    completedAppointments,
                    totalServices,
                },
                recentAppointments,
            },
        };
    } catch (error) {
        console.error("Dashboard API Error:", error);

        throw createError({
            statusCode: 500,
            statusMessage: "Failed to fetch dashboard data.",
        });
    }
});