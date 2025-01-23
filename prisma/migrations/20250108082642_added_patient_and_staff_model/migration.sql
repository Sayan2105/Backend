-- CreateTable
CREATE TABLE `Patient` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `patient_name` VARCHAR(191) NOT NULL,
    `role` VARCHAR(191) NOT NULL,
    `guardian_name` VARCHAR(191) NOT NULL,
    `gender` VARCHAR(191) NOT NULL,
    `dob` VARCHAR(191) NOT NULL,
    `age` VARCHAR(191) NOT NULL,
    `blood_group` VARCHAR(191) NOT NULL,
    `marital_status` VARCHAR(191) NOT NULL,
    `image` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `alergies` VARCHAR(191) NOT NULL,
    `aadhar` VARCHAR(191) NOT NULL,
    `address` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updateAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Patient_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Staff` (
    `staff_id` INTEGER NOT NULL,
    `role` VARCHAR(191) NOT NULL,
    `designation` VARCHAR(191) NOT NULL,
    `department` VARCHAR(191) NOT NULL,
    `specialist` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NOT NULL,
    `father_name` VARCHAR(191) NOT NULL,
    `mother_name` VARCHAR(191) NOT NULL,
    `gender` VARCHAR(191) NOT NULL,
    `marital_status` VARCHAR(191) NOT NULL,
    `blood_group` VARCHAR(191) NOT NULL,
    `dob` VARCHAR(191) NOT NULL,
    `date_of_joining` VARCHAR(191) NOT NULL,
    `phone` VARCHAR(191) NOT NULL,
    `emergency_contact` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NOT NULL,
    `image` VARCHAR(191) NOT NULL,
    `current_address` VARCHAR(191) NOT NULL,
    `permanent_address` VARCHAR(191) NOT NULL,
    `qualification` VARCHAR(191) NOT NULL,
    `work_experience` VARCHAR(191) NOT NULL,
    `note` VARCHAR(191) NOT NULL,
    `PAN` VARCHAR(191) NOT NULL,
    `national_identification_number` VARCHAR(191) NOT NULL,
    `local_identification_number` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Staff_email_key`(`email`),
    PRIMARY KEY (`staff_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
