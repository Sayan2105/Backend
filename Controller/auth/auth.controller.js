import dotenv from 'dotenv';
import prisma from '../../database/config.js';
import { generateToken } from '../../utils/generateToken.js';
import bcrypt from 'bcryptjs';
import { forgetPasswordTemplate } from '../../template/forgetPassword.js';
import { sendMail } from '../../utils/sendMail.js'

dotenv.config()

export const signInUser = async (req, res) => {

    try {

        const { email, password } = await req.body

        let user = await prisma.patient.findUnique({ where: { email } })

        if (!user) {
            user = await prisma.staff.findFirst({ where: { email } })
        }

        if (!user) return res.status(400).send({ message: 'User not found' })

        // const isPasswordCorrect = await bcrypt.compare(password, user.password)

        const isPasswordCorrect = password === user.password

        if (!isPasswordCorrect) return res.status(400).send({ message: 'User or password is incorrect' })

        const Role = user.role

        // Create the JWT payload
        const payload = {
            id: user.id,
            name: user.name,
            role: Role,
            email: user.email,
            image: user.image,
            gender: user.gender,
        };

        generateToken(payload, res)

        return res.send(
            {
                id: user.id,
                name: user.name,
                role: Role,
                email: user.email,
                gender: user.gender,
                image: user.image,
            }
        )
    }
    catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}

export const checkAuth = async (req, res) => {
    try {
        const { user } = req
        return res.json(user)
    } catch (error) {
        res.status(401).json({ message: error.message })
    }
}

export const signOut = async (req, res) => {
    try {
        res.cookie('token', '', { maxAge: 0, httpOnly: true });
        return res.status(200).json({ message: 'User signed out successfully' })
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}

export const forgetPassword = async (req, res) => {
    try {
        const { email } = req.body
        let user = await prisma.patient.findUnique({ where: { email } })
        if (!user) {
            user = await prisma.staff.findFirst({ where: { email } })
        }
        if (!user) return res.status(400).send({ message: 'User not found' })

        const salt = bcrypt.genSaltSync(10)
        const token = bcrypt.hashSync(user.email, salt)

        if (user.role === 'patient') {
            await prisma.patient.update({
                where: { email: user.email },
                data: { resetPasswordToken: token, resetPasswordExpires: String(Date.now() + 25 * 60 * 1000) }
            })
        } else {
            await prisma.staff.update({
                where: { email: user.email },
                data: { resetPasswordToken: token, resetPasswordExpires: String(Date.now() + 25 * 60 * 1000) }
            })
        }

        const template = forgetPasswordTemplate({ email, name: user.name, url: `${process.env.ORIGIN}/reset-password?token=${token}` })

        sendMail({
            to: user.email,
            subject: 'Reset Password',
            html: template
        })

        res.json({ message: "We have sent you an email with a link to reset your password. Please check your inbox." })

    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}

export const resetPassword = async (req, res) => {
    try {
        const { token, password } = req.body

        let user = await prisma.patient.findUnique({ where: { resetPasswordToken: token } })
        if (!user) {
            user = await prisma.staff.findFirst({ where: { resetPasswordToken: token } })
        }

        if (!user) return res.status(400).send({ message: "Invalid token" })

        if (Number(user.resetPasswordExpires) < Date.now()) {
            return res.status(400).send({ message: "Token expired" })
        }

        const salt = bcrypt.genSaltSync(10)
        const hashedPassword = bcrypt.hashSync(password, salt)

        if (user.role === 'patient') {
            await prisma.patient.update({
                where: { email: user.email },
                data: { password: hashedPassword, resetPasswordToken: null, resetPasswordExpires: null }
            })
        } else {
            await prisma.staff.update({
                where: { email: user.email },
                data: { password: hashedPassword, resetPasswordToken: null, resetPasswordExpires: null }
            })
        }

        res.json({ message: "Congraaltions! Your password has been reset successfully." })

    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}