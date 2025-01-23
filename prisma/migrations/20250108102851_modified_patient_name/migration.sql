/*
  Warnings:

  - You are about to drop the column `patient_name` on the `patient` table. All the data in the column will be lost.
  - Added the required column `name` to the `Patient` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `patient` DROP COLUMN `patient_name`,
    ADD COLUMN `name` VARCHAR(191) NOT NULL;
