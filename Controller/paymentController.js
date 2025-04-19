import prisma from '../database/config.js'
import { uID } from '../helpers/uidGenerator.js'
import { getPagination } from '../helpers/pagination.js'



export const createPayment = async (req, res) => {
    try {
        const { opdId, ipdId } = req.query
        const { date, amount, payment_mode, note } = req.body
        const TID = uID('TRANID')
        await prisma.payment.create({
            data: {
                id: TID,
                ipdId,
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




export const getPaymenstList = async (req, res) => {
    try {
        const { opdId, ipdId, search, page, limit } = req.query
        const condition = { opdId, ipdId }

        if (search) condition.OR = [
            { id: { contains: search } },
            { date: { contains: search } }
        ]

        // Pagination

        const { take, skip } = getPagination(page, limit)


        const [data, total_count] = await prisma.$transaction([
            prisma.payment.findMany({
                where: condition,
                skip,
                take,
                orderBy: {
                    createdAt: 'desc'
                }
            }),

            prisma.payment.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / take) || 0

        return res.send({ data, total_pages })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}