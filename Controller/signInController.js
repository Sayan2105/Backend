import prisma from '../database/config.js'
import bcrypt from 'bcryptjs'
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken'

dotenv.config()

export const signInUser = async (req, res) => {

    try {

        const { email, password } = await req.body

        let user = await prisma.patient.findUnique({
            where: {
                email
            },
            select: {
                id: true,
                name: true,
                gender: true,
                image: true,
                role: true,
                email: true,
                password: true
            }
        })


        if (!user) {
            user = await prisma.staff.findFirst({
                where: { email },
                select: {
                    id: true,
                    name: true,
                    gender: true,
                    image: true,
                    password: true,
                    email: true,
                    role: {
                        select: { name: true }
                    }
                }
            })
        }

        if (!user) return res.status(400).send({ message: 'User not found' })


        // const isPasswordCorrect = await bcrypt.compare(password, user.password)

        const isPasswordCorrect = password === user.password

        if (!isPasswordCorrect) return res.status(400).send({ message: 'User or password is incorrect' })

        const Role = user.role.name || user.role // both modal has separate role stretergy

        // Create the JWT payload
        const payload = {
            id: user.id,
            name: user.name,
            role: Role,
            email: user.email
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '24h' });

        return res.send({
            message: 'User sign in successfully',
            token,
            user: {
                id: user.id,
                name: user.name,
                role: Role,
                email: user.email,
                gender: user.gender,
                image: user.image,
            }
        })
    }
    catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}
