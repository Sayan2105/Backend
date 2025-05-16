import prisma from '../database/config.js'
import { uID } from '../helpers/uidGenerator.js'
import { getPagination } from '../helpers/pagination.js'
import { ChargeStatus } from '@prisma/client'



export const createPayment = async (req, res) => {
    try {

        const { opdId, ipdId } = req.query
        const { date, amount, paid_amount, balance_amount, chargeId, payment_mode, note } = req.body
        const TID = uID('TRANID')

        await prisma.$transaction(async (tx) => {
            await tx.payment.create({
                data: {
                    id: TID,
                    ipdId,
                    opdId,
                    paid_amount,
                    balance_amount,
                    date,
                    amount,
                    payment_mode,
                    note,
                    charge: {
                        connect: chargeId.map(id => ({ id }))
                    }
                }
            })

            // Mark all charges paid related to this payment
            await tx.charge.updateMany({
                where: { id: { in: chargeId } },
                data: {
                    isPaid: ChargeStatus.Paid
                }
            })

            return res.send({
                message: "Payment created successfully"
            })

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

        const { date, amount, paid_amount, balance_amount, chargeId, payment_mode, note } = req.body

        await prisma.$transaction(async (tx) => {
            // 1. Get the current charges associated with this payment
            const currentPayment = await tx.payment.findUnique({
                where: { id },
                include: {
                    charge: {
                        select: { id: true }
                    }
                }
            })

            if (!currentPayment) {
                return res.status(400).send({
                    message: 'Payment not found'
                })
            }

            // Get current and new charge IDs as sets for easier comparison
            const currentChargeIds = new Set(currentPayment.charge.map(c => c.id))
            const newChargeIds = new Set(chargeId.map(id => parseInt(id)))

            // 2. Determine charges to remove and charges to add
            const chargesToRemove = [...currentChargeIds].filter(id => !newChargeIds.has(id))
            const chargesToAdd = [...newChargeIds].filter(id => !currentChargeIds.has(id))

            // 3. Mark removed charges as unpaid
            if (chargesToRemove.length > 0) {
                await tx.charge.updateMany({
                    where: { id: { in: chargesToRemove } },
                    data: { isPaid: ChargeStatus.Unpaid }
                })
            }

            // 4. Update the payment record
            await tx.payment.update({
                where: { id },
                data: {
                    date,
                    amount,
                    payment_mode,
                    note,
                    paid_amount,
                    balance_amount,
                    charge: {
                        set: chargeId.map(id => ({ id: parseInt(id) }))
                    }
                }
            })

            // 5. Mark all charges in the new set as paid
            await tx.charge.updateMany({
                where: { id: { in: chargesToAdd } },
                data: { isPaid: ChargeStatus.Paid }
            })

            return res.send({
                message: "Payment updated successfully"
            })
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

        await prisma.$transaction(async (tx) => {
            const payment = await tx.payment.delete({
                where: { id },
                include: {
                    charge: {
                        select: { id: true }
                    }
                }
            })

            await tx.charge.updateMany({
                where: { id: { in: payment.charge.map(c => c.id) } },
                data: {
                    isPaid: ChargeStatus.Unpaid
                }
            })

            return res.send({
                message: "Payment deleted successfully"
            })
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
                include: {
                    charge: {
                        select: {
                            id: true,
                            chargeNames: {
                                select: { name: true }
                            }
                        }
                    }
                },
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