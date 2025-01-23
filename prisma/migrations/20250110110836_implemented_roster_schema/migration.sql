-- CreateTable
CREATE TABLE `Roster` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `staff_id` INTEGER NOT NULL,
    `shiftStartTime` VARCHAR(191) NOT NULL,
    `shiftEndTime` VARCHAR(191) NOT NULL,
    `shiftStartDate` VARCHAR(191) NOT NULL,
    `shiftEndDate` VARCHAR(191) NOT NULL,
    `shift` VARCHAR(191) NOT NULL,
    `note` VARCHAR(191) NOT NULL,
    `staffId` INTEGER NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Roster` ADD CONSTRAINT `Roster_staffId_fkey` FOREIGN KEY (`staffId`) REFERENCES `Staff`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
