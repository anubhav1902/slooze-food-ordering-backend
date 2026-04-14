/*
  Warnings:

  - You are about to drop the column `details` on the `PaymentMethod` table. All the data in the column will be lost.
  - You are about to drop the column `type` on the `PaymentMethod` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `PaymentMethod` table. All the data in the column will be lost.
  - Added the required column `name` to the `PaymentMethod` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `PaymentMethod` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "PaymentMethod" DROP CONSTRAINT "PaymentMethod_userId_fkey";

-- AlterTable
ALTER TABLE "PaymentMethod" DROP COLUMN "details",
DROP COLUMN "type",
DROP COLUMN "userId",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;
