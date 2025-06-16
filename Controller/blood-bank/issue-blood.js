import pkg from '@prisma/client'
import prisma from '../../database/config.js'
import { getPagination } from '../../helpers/pagination.js'
import { uID } from '../../helpers/uidGenerator.js'
import { roleBasedCondition } from '../../utils/roleBasedCondition.js'
const { STATUS } = pkg;


export const createIssueBlood = async (req, res) => {
    try {
        const data = await req.body
        const id = uID('BIBN')
        await prisma.$transaction([
            prisma.issueBlood.create({
                data: { ...data, id },
            }),
            prisma.donation.update({
                where: { bag: data.bag },
                data: { status: STATUS['USED'] }
            })
        ])
        res.status(201).json({ message: 'Blood issued successfully' })
    } catch (e) {
        res.status(500).json({ message: e.message })
    } finally {
        await prisma.$disconnect()
    }
}


export const updateIssueBlood = async (req, res) => {
    try {

        const id = req.params.id
        const data = await req.body

        await prisma.issueBlood.update({
            where: { id },
            data
        })

        res.status(200).json({ message: 'Record updated successfully' })

    } catch (e) {
        res.status(500).json({ message: e.message })
    } finally {
        await prisma.$disconnect()
    }
}




export const deleteIssueBlood = async (req, res) => {
    try {
        const id = req.params.id
        await prisma.$transaction(async (tx) => {
            const data = await tx.issueBlood.delete({ where: { id } })
            await tx.donation.update({
                where: { bag: data.bag },
                data: { status: STATUS['AVAILABLE'] }
            })
            return res.status(200).json({ message: 'Record deleted successfully' })
        })
    } catch (e) {
        res.status(500).json({ message: e.message })
    } finally {
        await prisma.$disconnect()
    }
}




export const getIssueBloodBYId = async (req, res) => {
    try {
        const id = req.params.id
        const issueBlood = await prisma.issueBlood.findUnique({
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
                    select: {
                        charge_type: true
                    }
                },
                chargeCategory: {
                    select: {
                        category: true
                    }
                },
                chargeName: {
                    select: {
                        name: true
                    }
                }
            }
        })
        res.status(200).json(issueBlood)
    } catch (e) {
        res.status(500).json({ message: e.message })
    } finally {
        await prisma.$disconnect()
    }
}




export const getIssueBloods = async (req, res) => {
    try {

        const { page, limit, search } = req.query

        const condition = roleBasedCondition(req, true)

        if (search) condition.OR = [
            { date: { contains: search } },
            { patient: { name: { contains: search } } },
            { bag: { contains: search } },
            { blood_group: { contains: search } },
        ]

        const { take, skip } = getPagination(page, limit)

        const [data, total_count] = await prisma.$transaction([
            prisma.issueBlood.findMany({
                where: condition,
                select: {
                    id: true,
                    bag: true,
                    date: true,
                    doctor: true,
                    tax: true,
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
                skip,
                take,
                orderBy: {
                    createdAt: 'desc'
                }
            }),
            prisma.issueBlood.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / limit) || 0

        res.status(200).json({ data, total_pages })

    } catch (e) {
        res.status(500).json({ message: e.message })
    } finally {
        await prisma.$disconnect()
    }
}