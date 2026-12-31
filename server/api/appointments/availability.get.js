
import { defineHandler } from "nitro";
import { createError, getQuery } from "h3";

import prisma from "../../utils/prisma.js";
import { bookingConfig } from "../../config/booking.js";

export default defineHandler(async (event) => {
    const query = getQuery(event);
    const date = query.date;

    // Validate date format
    if (
        typeof date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {
        throw createError({
            statusCode: 400,
            statusMessage: "A valid date is required (YYYY-MM-DD).",
        });
    }

    const selectedDate = new Date(`${date}T00:00:00.000Z`);

    if (
        Number.isNaN(selectedDate.getTime()) ||
        selectedDate.toISOString().slice(0, 10) !== date
    ) {
        throw createError({
            statusCode: 400,
            statusMessage: "Invalid appointment date.",
        });
    }

    const {
        openingTime,
        closingTime,
        slotDuration,
    } = bookingConfig;

    const toMinutes = (time) => {
        const [hours, minutes] = time.split(":").map(Number);
        return hours * 60 + minutes;
    };

    const openingMinutes = toMinutes(openingTime);
    const closingMinutes = toMinutes(closingTime);

    if (
        !Number.isInteger(slotDuration) ||
        slotDuration <= 0 ||
        openingMinutes >= closingMinutes
    ) {
        throw createError({
            statusCode: 500,
            statusMessage: "Booking configuration is invalid.",
        });
    }

    // Get existing appointments for the selected date
    const appointments = await prisma.appointment.findMany({
        where: {
            preferredDate: selectedDate,
            status: {
                in: ["PENDING", "APPROVED", "COMPLETED"],
            },
        },
        select: {
            preferredTime: true,
        },
    });

    const bookedTimes = new Set(
        appointments.map((appointment) => appointment.preferredTime)
    );

    const slots = [];

    for (
        let minutes = openingMinutes;
        minutes + slotDuration <= closingMinutes;
        minutes += slotDuration
    ) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;

        const time24 = `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;

        const period = hours >= 12 ? "PM" : "AM";
        const displayHours = hours % 12 || 12;

        const label = `${displayHours}:${String(mins).padStart(2, "0")} ${period}`;

        const now = new Date();

        const currentDate = now.toISOString().slice(0, 10);
        const currentMinutes =
            now.getHours() * 60 + now.getMinutes();

        const isToday = date === currentDate;

        const isPastTime =
            isToday && minutes <= currentMinutes;

        slots.push({
            value: time24,
            label,
            available:
                !bookedTimes.has(label) && !isPastTime,
        });
    }

    return {
        success: true,
        data: {
            date,
            slotDuration,
            slots,
        },
    };
});
