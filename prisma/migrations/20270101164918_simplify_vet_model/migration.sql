/*
  Warnings:

  - You are about to drop the column `experience` on the `Vet` table. All the data in the column will be lost.
  - You are about to drop the column `slug` on the `Vet` table. All the data in the column will be lost.
  - Made the column `image` on table `Vet` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "Vet_slug_key";

-- AlterTable
ALTER TABLE "Vet" DROP COLUMN "experience",
DROP COLUMN "slug",
ALTER COLUMN "image" SET NOT NULL,
ALTER COLUMN "designation" DROP NOT NULL;
