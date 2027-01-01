import { z } from "zod";

export const createBlogSchema = z.object({
    title: z.string().trim().min(3).max(200),

    excerpt: z.string().trim().max(2000).nullable().optional(),

    content: z.string().trim().min(10),

    coverImage: z.string().trim().max(500).nullable().optional(),

    status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional(),
});