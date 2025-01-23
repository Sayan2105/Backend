-- AlterTable
ALTER TABLE `patient` MODIFY `image` VARCHAR(191) NULL,
    MODIFY `alergies` VARCHAR(191) NULL,
    MODIFY `aadhar` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `staff` MODIFY `marital_status` VARCHAR(191) NULL,
    MODIFY `blood_group` VARCHAR(191) NULL,
    MODIFY `date_of_joining` VARCHAR(191) NULL,
    MODIFY `phone` VARCHAR(191) NULL,
    MODIFY `emergency_contact` VARCHAR(191) NULL,
    MODIFY `image` VARCHAR(191) NULL,
    MODIFY `current_address` VARCHAR(191) NULL,
    MODIFY `permanent_address` VARCHAR(191) NULL,
    MODIFY `qualification` VARCHAR(191) NULL,
    MODIFY `work_experience` VARCHAR(191) NULL,
    MODIFY `note` VARCHAR(191) NULL,
    MODIFY `PAN` VARCHAR(191) NULL,
    MODIFY `national_identification_number` VARCHAR(191) NULL,
    MODIFY `local_identification_number` VARCHAR(191) NULL;

-- CreateTable
CREATE TABLE `Appointment` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `doctorId` INTEGER NOT NULL,
    `patientId` INTEGER NOT NULL,
    `fees` VARCHAR(191) NOT NULL,
    `shift` VARCHAR(191) NOT NULL,
    `appointment_date` DATETIME(3) NOT NULL,
    `appointment_priority` VARCHAR(191) NOT NULL,
    `symptom_type` VARCHAR(191) NOT NULL,
    `symptom_description` VARCHAR(191) NULL,
    `payment_mode` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL,
    `discount` VARCHAR(191) NULL,
    `alternative_address` VARCHAR(191) NULL,
    `reference` VARCHAR(191) NULL,
    `previous_medical_issue` VARCHAR(191) NULL,
    `message` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Appointment` ADD CONSTRAINT `Appointment_doctorId_fkey` FOREIGN KEY (`doctorId`) REFERENCES `Staff`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Appointment` ADD CONSTRAINT `Appointment_patientId_fkey` FOREIGN KEY (`patientId`) REFERENCES `Patient`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
