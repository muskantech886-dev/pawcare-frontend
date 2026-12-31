/*
  Warnings:

  - A unique constraint covering the columns `[preferredDate,preferredTime]` on the table `Appointment` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Appointment_preferredDate_preferredTime_key" ON "Appointment"("preferredDate", "preferredTime");
