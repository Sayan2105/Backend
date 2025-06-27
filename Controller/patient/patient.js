import dotenv from 'dotenv';
import prisma from '../../database/config.js';
import { removeImage } from '../../utils/remove-image.js';
import { sendMail } from '../../utils/sendMail.js';
import { emailVerficationToken } from '../../helpers/emailVerficationToken.js'
import { sendVerificationEmail } from '../../template/sendEmailVerification.js'

dotenv.config()


export const registerPatient = async (req, res) => {
    try {

        const parsedBody = {}

        Object.entries(req.body).forEach(([key, value]) => {
            parsedBody[key] = JSON.parse(value)
        })

        const patient = await prisma.patient.findUnique({ where: { email: parsedBody.email } })
        const staff = await prisma.staff.findUnique({ where: { email: parsedBody.email } })

        if (patient) return res.status(400).send({ message: 'Patient already exists' })

        if (staff) return res.status(400).send({ message: 'This email already exists with different role' })

        // const verficationToken = emailVerficationToken()

        // for encrypting password

        // const salt = await bcrypt.genSalt(10)

        // const hashedPassword = await bcrypt.hash(password, salt)

        const data = await prisma.patient.create({
            data: {
                ...parsedBody,
                image: req.file?.filename,
            }
        })


        if (!data) return res.status(400).send({ message: 'Something went wrong' })

        // will available on production
        // sendMail({
        //     to: data.email,
        //     subject: 'Verify Your Email Address',
        //     html: sendVerificationEmail({
        //         name: data.name,
        //         email: data.email,
        //         verificationUrl: `${process.env.ORIGIN}/verify-email?userId=${data.id}&token=${verficationToken}`
        //     })
        // })

        return res.send({
            id: data.id,
            message: 'Patient registred successfully , we have sent you a verification email'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}



export const updatePatient = async (req, res) => {

    try {

        const data = req.body;

        const parsedBody = {}

        Object.entries(data).forEach(([key, value]) => {
            parsedBody[key] = JSON.parse(value)
        })

        const staff = await prisma.staff.findUnique({ where: { email: parsedBody.email } })

        if (staff) return res.status(400).send({ message: 'This email already exists with different role' })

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
                ...parsedBody,
                image: req.file?.filename ? req.file.filename : patient.image,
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
    }
};



// patients list for Creating appointment

export const getPatients = async (req, res) => {

    try {

        const { search } = await req.query

        const condition = {};

        if (search) {
            (!isNaN(search)) ?
                condition.id = +search
                :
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
    }
}