import { defineHandler } from "nitro";
import { createError, getRouterParam, readBody } from "h3";

import prisma from "../../../utils/prisma.js";
import { requireAdmin } from "../../../utils/requireAdmin.js";
import { updateAppointmentStatusSchema } from "../../../validators/appointment.schema.js";

const allowedTransitions = {
    PENDING: ["APPROVED", "REJECTED", "CANCELLED"],
    APPROVED: ["COMPLETED", "CANCELLED"],
    REJECTED: [],
    CANCELLED: [],
    COMPLETED: [],
};

export default defineHandler(async (event) => {
    await requireAdmin(event);

    const id = getRouterParam(event, "id");
    const body = await readBody(event);

    const validation = updateAppointmentStatusSchema.safeParse(body);

    if (!validation.success) {
        throw createError({
            statusCode: 400,
            statusMessage: "Invalid appointment status.",
        });
    }

    try {
        const appointment = await prisma.appointment.findUnique({
            where: { id },
        });

        if (!appointment) {
            throw createError({
                statusCode: 404,
                statusMessage: "Appointment not found.",
            });
        }

        const { status } = validation.data;

        if (!allowedTransitions[appointment.status].includes(status)) {
            throw createError({
                statusCode: 400,
                statusMessage: `Cannot change appointment from ${appointment.status} to ${status}.`,
            });
        }

        const result = await prisma.appointment.updateMany({
            where: {
                id,
                status: appointment.status,
            },
            data: { status },
        });

        if (result.count === 0) {
            throw createError({
                statusCode: 409,
                statusMessage: "Appointment was updated by another request. Refresh and try again.",
            });
        }

        const updatedAppointment = await prisma.appointment.findUnique({
            where: { id },
        });

        return {
            success: true,
            message: "Appointment status updated successfully.",
            data: updatedAppointment,
        };
    } catch (error) {
        if (error.statusCode) throw error;

        if (error.code === "P2002") {
            throw createError({
                statusCode: 409,
                statusMessage: "This appointment time is already booked.",
            });
        }

        console.error("Appointment status update failed:", error);

        throw createError({
            statusCode: 500,
            statusMessage: "Failed to update appointment status.",
        });
    }
});