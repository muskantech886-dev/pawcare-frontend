
import { z } from "zod";

export const updateSettingsSchema = z.object({
    address: z.string().trim().max(500).nullable().optional(),
    email: z.string()
        .trim()
        .email("Invalid email address.")
        .max(255)
        .nullable()
        .optional(),
    phone: z.string().trim().max(30).nullable().optional(),
});

export const changePasswordSchema = z.object({
    currentPassword: z.string().min(1, "Current password is required."),
    newPassword: z.string()
        .min(6, "Password must contain at least 6 characters.")
        .max(128),
    confirmPassword: z.string(),
}).refine(
    (data) => data.newPassword === data.confirmPassword,
    {
        message: "New passwords do not match.",
        path: ["confirmPassword"],
    }
).refine(
    (data) => data.currentPassword !== data.newPassword,
    {
        message: "New password must be different from current password.",
        path: ["newPassword"],
    }
);
