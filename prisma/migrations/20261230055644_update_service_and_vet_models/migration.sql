/*
  Warnings:

  - You are about to drop the column `bio` on the `Vet` table. All the data in the column will be lost.
  - You are about to drop the column `specialization` on the `Vet` table. All the data in the column will be lost.
  - Added the required column `category` to the `Service` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shortDescription` to the `Service` table without a default value. This is not possible if the table is not empty.
  - Added the required column `designation` to the `Vet` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Service" ADD COLUMN     "category" TEXT NOT NULL,
ADD COLUMN     "highlights" TEXT[],
ADD COLUMN     "shortDescription" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Vet" DROP COLUMN "bio",
DROP COLUMN "specialization",
ADD COLUMN     "biography" TEXT,
ADD COLUMN     "designation" TEXT NOT NULL,
ALTER COLUMN "experience" SET DATA TYPE TEXT;
