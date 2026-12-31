
import { defineHandler } from "nitro";
import { readBody, createError } from "h3";
import prisma from "../utils/prisma.js";
import { appointmentSchema } from "../validators/appointment.validator.js";

export default defineHandler(async (event) => {
    const body = await readBody(event);

    // Validate incoming request data
    const validation = appointmentSchema.safeParse(body);

    if (!validation.success) {
        throw createError({
            statusCode: 400,
            statusMessage: "Invalid appointment information",
            data: validation.error.flatten(),
        });
    }

    const data = validation.data;

    // Verify that the selected service exists and is active
    const service = await prisma.service.findFirst({
        where: {
            id: data.service,
            isActive: true,
        },
        select: { id: true },
    });

    if (!service) {
        throw createError({
            statusCode: 400,
            statusMessage: "Selected service is unavailable",
        });
    }

    // Verify veterinarian only when one was selected
    if (data.vetId) {
        const vet = await prisma.vet.findFirst({
            where: {
                id: data.vetId,
                isActive: true,
            },
            select: { id: true },
        });

        if (!vet) {
            throw createError({
                statusCode: 400,
                statusMessage: "Selected veterinarian is unavailable",
            });
        }
    }

    // Save appointment in database
    const appointment = await prisma.appointment.create({
        data: {
            ownerName: data.ownerName,
            email: data.email,
            phone: data.phone,
            petName: data.petName,
            petType: data.petType,
            breed: data.breed || null,
            petAge: data.petAge || null,
            preferredDate: new Date(`${data.date}T00:00:00.000Z`),
            preferredTime: data.time,
            notes: data.notes || null,
            serviceId: data.service,
            vetId: data.vetId || null,
            status: "PENDING",
        },
        select: {
            id: true,
            ownerName: true,
            petName: true,
            preferredDate: true,
            preferredTime: true,
            status: true,
            createdAt: true,
        },
    });

    return {
        success: true,
        message: "Appointment request submitted successfully",
        data: appointment,
    };
});
