import pkg from '@prisma/client'
import prisma from '../../database/config.js'
import { getPagination } from '../../helpers/pagination.js'
import { uID } from '../../helpers/uidGenerator.js'
import { roleBasedCondition } from '../../utils/roleBasedCondition.js'
const { STATUS } = pkg;



export const createIssueBloodComponent = async (req, res) => {
    try {
        const data = req.body
        const id = uID('CIBN')

        await prisma.$transaction([
            prisma.issueBloodComponent.create({
                data: { id, ...data }
            }),
            prisma.bloodComponent.update({
                where: { bag: data.bag },
                data: { status: STATUS['USED'] }
            })
        ])

        return res.json({ message: 'Component issued successfully' })

    } catch (error) {
        return res.status(400).json({ message: error.message })
    } finally {
        await prisma.$disconnect()
    }
}



export const getIssueBloodComponents = async (req, res) => {
    try {

        const { search, page, limit } = req.query

        const condition = roleBasedCondition(req, true)

        if (search) condition.OR = [
            { id: { contains: search } },
            { bag: { contains: search } },
            { blood_group: { contains: search } },
            { patient: { name: { contains: search } } },
            { doctor: { contains: search } },
        ]

        const { take, skip } = getPagination(page, limit)

        const [data, total_count] = await prisma.$transaction([
            prisma.issueBloodComponent.findMany({
                where: condition,
                select: {
                    id: true,
                    bag: true,
                    date: true,
                    doctor: true,
                    tax: true,
                    component: true,
                    discount: true,
                    standard_charge: true,
                    net_amount: true,
                    blood_group: true,
                    patient: {
                        select: {
                            name: true,
                            gender: true,
                            image: true
                        }
                    }
                },
                take,
                skip,
                orderBy: { createdAt: 'desc' }
            }),
            prisma.issueBloodComponent.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / take) || 0

        return res.status(200).json({ data, total_pages })

    } catch (error) {
        return res.status(400).json({ message: error.message })
    } finally {
        await prisma.$disconnect()
    }
}


export const deleteIssueBloodComponent = async (req, res) => {
    try {
        const id = req.params.id
        await prisma.$transaction(async (tx) => {
            const data = await tx.issueBloodComponent.delete({ where: { id } })
            await tx.bloodComponent.update({
                where: { bag: data.bag },
                data: { status: STATUS['AVAILABLE'] }
            })
            return res.status(200).json({ message: "Component deleted successfully" })
        })
        return res.status(200).json({ message: "Component deleted successfully" })
    } catch (error) {
        return res.status(400).json({ message: error.message })
    } finally {
        await prisma.$disconnect()
    }
}


export const getIssueBloodComponentById = async (req, res) => {
    try {
        const id = req.params.id
        const data = await prisma.issueBloodComponent.findUnique({
            where: { id },
            include: {
                patient: {
                    select: {
                        name: true,
                        address: true,
                        phone: true,
                        email: true,
                    }
                },

                chargeType: {
                    select: { charge_type: true }
                },

                chargeCategory: {
                    select: { category: true }
                },
                chargeName: {
                    select: { name: true }
                }
            }
        })

        res.json(data)
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}