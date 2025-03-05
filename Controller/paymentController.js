import prisma from '../database/config.js'
import { uID } from '../helpers/uidGenerator.js'



export const createPayment = async (req, res) => {
    try {
        const { opdId } = req.params
        const { date, amount, payment_mode, note } = req.body
        const TID = uID('TRANID')
        await prisma.payment.create({
            data: {
                id: TID,
                opdId,
                date,
                amount,
                payment_mode,
                note
            }
        })

        return res.send({
            message: "Payment created successfully"
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}




export const updatePayment = async (req, res) => {
    try {
        const id = req.params.id
        const { amount, date, note, payment_mode } = req.body
        await prisma.payment.update({
            where: { id },
            data: {
                date,
                amount,
                payment_mode,
                note
            }
        })

        return res.send({
            message: "Payment updated successfully"
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}




export const deletePayment = async (req, res) => {
    try {
        const id = req.params.id
        await prisma.payment.delete({
            where: { id }
        })
        return res.send({
            message: "Payment deleted successfully"
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getPaymentDetails = async (req, res) => {
    try {
        const id = req.params.id
        const data = await prisma.payment.findUnique({
            where: { id }
        })
        return res.send(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}




export const getPaymenstList = async (req, res) => {
    try {
        const { opdId, search, page, limit } = req.query
        const condition = { opdId }

        if (search) condition.OR = [
            { id: { contains: search } },
            { date: { contains: search } }
        ]

        // Pagination
        const Page = +page || 1
        const Limit = +limit || 10
        const Skip = (Page - 1) * Limit


        const [data, total_count] = await prisma.$transaction([
            prisma.payment.findMany({
                where: condition,
                skip: Skip,
                take: Limit,
                orderBy: {
                    createdAt: 'desc'
                }
            }),

            prisma.payment.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / Limit)

        return res.send({ data, total_pages })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}