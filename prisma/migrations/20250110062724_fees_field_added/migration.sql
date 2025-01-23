/*
  Warnings:

  - Added the required column `fees` to the `Staff` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `staff` ADD COLUMN `fees` VARCHAR(191) NOT NULL;
