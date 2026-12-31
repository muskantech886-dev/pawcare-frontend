
import { z } from "zod";

export const appointmentSchema = z.object({
    ownerName: z.string().trim().min(2).max(100),

    email: z.string().trim().email().max(255),

    phone: z.string()
        .trim()
        .min(7)
        .max(20),

    petName: z.string().trim().min(1).max(100),

    petType: z.string().trim().min(1).max(50),

    breed: z.string().trim().max(100).optional(),

    petAge: z.string().trim().max(20).optional(),

    service: z.string().uuid(),

    vetId: z.union([
        z.string().uuid(),
        z.literal(""),
    ]).optional(),

    date: z.iso.date(),

    time: z.string().min(1).max(50),

    notes: z.string().trim().max(2000).optional(),
});
