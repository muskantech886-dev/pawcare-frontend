import { z } from "zod";

export const updateAppointmentStatusSchema = z.object({
    status: z.enum([
        "APPROVED",
        "REJECTED",
        "CANCELLED",
        "COMPLETED",
    ]),
});