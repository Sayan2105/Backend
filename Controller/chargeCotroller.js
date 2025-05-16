import { ChargeStatus } from '@prisma/client'
import prisma from '../database/config.js'
import { getPagination } from '../helpers/pagination.js'

export const createCharge = async (req, res) => {
    try {

        const { opdId, ipdId } = await req.query

        const { charge } = await req.body

        // cause charge is an Array of objects (i adding opdId and ipdId)
        const mappedCharges = charge.map(item => ({ ...item, opdId, ipdId, }))

        await prisma.charge.createMany({
            data: mappedCharges
        })


        return res.send({
            message: 'Charge created successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}




export const deleteCharge = async (req, res) => {
    try {

        const id = await +req.params.id

        await prisma.charge.delete({
            where: { id }
        })

        return res.send({
            message: 'Record deleted successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const updateCharge = async (req, res) => {
    try {

        const id = await +req.params.id

        const { charge } = await req.body

        // cause here array of object will be come
        const extractedObj = charge[0]

        await prisma.charge.update({
            where: { id },
            data: extractedObj
        })

        return res.send({
            message: 'Record updated successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getChargesList = async (req, res) => {
    try {

        const { opdId, ipdId, search, page, limit, paymentId } = req.query

        const condition = { opdId, ipdId } // static

        if (search) condition.OR = [
            { date: { contains: search } },
            { isPaid: ChargeStatus[search] }
        ]

        // for pagination
        const { skip, take } = getPagination(page, limit)

        const [data, total_count] = await prisma.$transaction([
            prisma.charge.findMany({
                where: condition,
                include: {
                    categoryId: false,
                    chargeTypeId: false,
                    chargeNameId: false,
                    chargeType: {
                        select: {
                            id: true,
                            charge_type: true
                        }
                    },
                    chargeNames: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                },
                skip,
                take,
                orderBy: {
                    id: 'desc'
                }
            }),

            prisma.charge.count({ where: condition })

        ])


        // getting those charge which are paid for specific payment in edit mode
        if (paymentId) {
            const payment = await prisma.payment.findUnique({
                where: { id: paymentId },
                select: {
                    charge: {
                        include: {
                            chargeNames: {
                                select: { name: true }
                            }
                        }
                    }
                }
            })


            if (payment) {
                payment.charge.forEach((charge) => {
                    data.push(charge)
                })
            }

        }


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



export const getChargeDEtails = async (req, res) => {
    try {

        const id = +req.params.id

        const data = await prisma.charge.findUnique({
            where: { id },
            include: {
                chargeType: {
                    select: {
                        id: true,
                        charge_type: true
                    }
                },
                chargeCategory: {
                    select: {
                        id: true,
                        category: true
                    }
                },
                chargeNames: {
                    select: {
                        id: true,
                        name: true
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
        await prisma.$disconnect()
    }
}