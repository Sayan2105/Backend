import prisma from '../database/config.js'
import bcrypt from 'bcryptjs'
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken'

dotenv.config()

export const registerPatient = async (req, res) => {
    try {

        const { name, guardian_name, gender, dob, age, blood_group, marital_status, image, phone, email, password, alergies, aadhar, address
        } = await req.body;


        const patient = await prisma.patient.findUnique({
            where: {
                email: email
            }
        })

        if (patient) {
            return res.status(400).send({ message: 'Patient already exists' })
        }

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
                image,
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


        const patient = await prisma.patient.findUnique({
            where: { id }
        });

        if (!patient) {
            return res.status(404).send({ message: 'Patient not found' });
        }


        if (email && email !== patient.email) {
            const emailExists = await prisma.patient.findUnique({
                where: { email }
            });

            if (emailExists) {
                return res.status(400).send({ message: 'Email already exists' });
            }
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
                image,
                phone,
                email,
                password,
                allergies,
                aadhar,
                address
            }
        });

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
            where: { id }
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

        await prisma.patient.delete({
            where: { id }
        })

        return res.send({
            message: 'Deatils deleted successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}





// Appointments list retrival for patient page

export const getAppointments = async (req, res) => {
    try {

        const id = +req.params.id

        const data = await prisma.patient.findUnique({
            where: { id },
            include: {
                password: false,
                appointment: {
                    include: {
                        doctor: {
                            select: {
                                name: true
                            }
                        }
                    }
                }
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