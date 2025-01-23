/*
  Warnings:

  - You are about to drop the column `staff_id` on the `roster` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `roster` DROP COLUMN `staff_id`,
    MODIFY `note` VARCHAR(191) NULL;
