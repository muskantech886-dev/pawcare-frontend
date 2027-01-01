CREATE UNIQUE INDEX "Appointment_active_slot_key"
ON "Appointment" ("preferredDate", "preferredTime")
WHERE "status" IN ('PENDING', 'APPROVED', 'COMPLETED');