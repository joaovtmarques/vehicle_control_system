/*
  Warnings:

  - You are about to drop the column `documents` on the `Stamp` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[plate]` on the table `Vehicle` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Stamp" DROP COLUMN "documents";

-- CreateIndex
CREATE UNIQUE INDEX "Vehicle_plate_key" ON "Vehicle"("plate");
