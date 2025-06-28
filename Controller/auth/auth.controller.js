import dotenv from 'dotenv';
import prisma from '../../database/config.js';
import { generateToken } from '../../utils/generateToken.js';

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