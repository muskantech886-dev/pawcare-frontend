
import { z } from "zod";

export const createVetSchema = z.object({
    name: z.string().trim().min(2).max(150),

    designation: z
        .string()
        .trim()
        .max(150)
        .nullable()
        .optional(),

    biography: z
        .string()
        .trim()
        .max(5000)
        .nullable()
        .optional(),

    image: z
        .string()
        .trim()
        .max(500)
        .nullable()
        .optional(),

    isActive: z.boolean().optional(),
});
