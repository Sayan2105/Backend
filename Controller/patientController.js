import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import prisma from '../database/config.js';
import { removeImage } from '../utils/remove-image.js';

dotenv.config()

export const registerPatient = async (req, res) => {
    try {

        const { name, guardian_name, gender, dob, age, blood_group, marital_status, image, phone, email, password, alergies, aadhar, address
        } = await req.body;


        const patient = await prisma.patient.findUnique({ where: { email } })
        const staff = await prisma.staff.findUnique({ where: { email } })

        if (patient) return res.status(400).send({ message: 'Patient already exists' })

        if (staff) return res.status(400).send({ message: 'This email already exists with different role' })

        // for encrypting password

        // const salt = await bcrypt.genSalt(10)

        // const hashedPassword = await bcrypt.hash(password, salt)


        await prisma.patient.create({
            data: {
                name,
                guardian_name,
                gender,
                dob,
                age,
                blood_group,
                marital_status,
                image: req.file?.filename,
                phone,
                email,
                password,
                alergies,
                aadhar,
                address
            }
        })


        return res.send({
            message: 'Patient registred successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



export const updatePatient = async (req, res) => {

    try {

        const { name, guardian_name, gender, dob, age, blood_group, marital_status, image, phone, email, password, allergies, aadhar, address } = req.body;
        const id = +req.params.id;

        const { user } = req

        if (user.id !== id && user.role !== 'admin') return res.status(403).json({ message: 'Your not authorized to perform this action' })


        const patient = await prisma.patient.findUnique({
            where: { id }
        });

        if (!patient) {
            return res.status(404).send({ message: 'Patient not found' });
        }


        await prisma.patient.update({
            where: { id },
            data: {
                name,
                guardian_name,
                gender,
                dob,
                age,
                blood_group,
                marital_status,
                image: req.file?.filename ? req.file.filename : patient.image,
                phone,
                email,
                allergies,
                aadhar,
                address
            }
        });

        if (req.file) await removeImage(patient.image) // removing old image

        return res.status(200).send({
            message: 'Patient updated successfully'
        });

    } catch (error) {
        return res.status(400).send({
            message: error.message
        });
    } finally {
        prisma.$disconnect()
    }
};





// patients list for Creating appointment

export const getPatients = async (req, res) => {

    try {

        const { search } = await req.query

        const condition = {};


        if (!isNaN(search)) {
            condition.id = +search
        } else {
            condition.name = { contains: search }
        }


        const data = await prisma.patient.findMany({
            where: condition,
            select: {
                id: true,
                name: true
            }
        })

        return res.send(data)

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}




export const getPatientDetails = async (req, res) => {
    try {

        const id = +req.params.id

        const data = await prisma.patient.findUnique({
            where: { id },
            include: {
                password: false
            }
        })

        return res.send(data)

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



export const deletePatient = async (req, res) => {
    try {

        const id = +req.params.id

        const patient = await prisma.patient.delete({
            where: { id }
        })

        if (patient.image) await removeImage(patient.image)

        return res.send({
            message: 'Details deleted successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}




export const ResetPassword = async (req, res) => {
    try {

        const id = +req.params.id

        const { password } = req.body

        const { user } = req

        if (user.id !== id && user.role !== 'admin') return res.status(403).json({ message: 'Your not authorized to perform this action' })

        await prisma.$transaction(async (tx) => {
            const user = tx.patient.findUnique({ where: { id } })
            if (!user) throw { message: "User not found", status: 404 }

            // for encrypting password

            // const salt = await bcrypt.genSalt(10)

            // const hashedPassword = await bcrypt.hash(password, salt)

            await tx.patient.update({
                where: { id },
                data: { password }
            })
        })

        res.json({ message: "Password reset successfully" })

    } catch (error) {
        const status = error.status || 400
        return res.status(status).json({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



export const getPatientCumulativeReport = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.patient.findUnique({
            where: { id },
            select: {
                name: true,
                image: true,
                gender: true,
                blood_group: true,
                phone: true,
                email: true,
                OPD: {
                    select: {
                        medications: true,
                        Operations: true,
                        Vitals: true,
                        timelines: true,
                        charges: true,
                        Payments: true,
                        prescriptions: true
                    }
                }
            }
        })

        res.json(data)
    } catch (error) {
        const status = error.status || 400
        return res.status(status).json({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}