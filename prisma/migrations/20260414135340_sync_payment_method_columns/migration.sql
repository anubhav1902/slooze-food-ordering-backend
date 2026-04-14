/*
  Warnings:

  - You are about to drop the column `createdAt` on the `PaymentMethod` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `PaymentMethod` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `PaymentMethod` table. All the data in the column will be lost.
  - Added the required column `details` to the `PaymentMethod` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `PaymentMethod` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `PaymentMethod` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "PaymentMethod" DROP COLUMN "createdAt",
DROP COLUMN "name",
DROP COLUMN "updatedAt",
ADD COLUMN     "details" TEXT NOT NULL,
ADD COLUMN     "type" TEXT NOT NULL,
ADD COLUMN     "userId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "PaymentMethod" ADD CONSTRAINT "PaymentMethod_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
