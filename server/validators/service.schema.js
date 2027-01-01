
import { z } from "zod";

export const createServiceSchema = z.object({
    title: z.string().trim().min(2).max(150),

    shortDescription: z.string().trim().min(5).max(500),

    description: z.string().trim().min(10),

    highlights: z
        .array(z.string().trim().min(1).max(200))
        .min(1)
        .max(20),

    price: z.number().positive().nullable().optional(),

    duration: z.number().int().positive().nullable().optional(),

    image: z.string().trim().max(500).nullable().optional(),

    isActive: z.boolean().optional(),
});
