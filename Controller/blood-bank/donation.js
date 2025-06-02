import prisma from "../../database/config.js"
import { getPagination } from '../../helpers/pagination.js'



export const createDonation = async (req, res) => {
    try {
        const data = await req.body
        await prisma.donation.create({
            data,
        })

        res.status(201).json({ message: "Donation created successfully" })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

export const getDonations = async (req, res) => {
    try {
        const { page, limit, search } = req.query

        const condition = {}

        if (search) condition.OR = [
            { donor: { name: { contains: search } } },
            { donor: { contact: { contains: search } } },
            { blood_group: { contains: search } },
            { bag: { contains: search } },
            { expiry: { contains: search } },
        ]

        const { take, skip } = getPagination(page, limit)

        const [data, total_count] = await prisma.$transaction([
            prisma.donation.findMany({
                where: condition,
                include: {
                    donor: {
                        select: {
                            name: true,
                            gender: true,
                            contact: true,
                        }
                    }
                },
                take,
                skip,
                orderBy: {
                    id: "desc",
                },
            }),
            prisma.donation.count({ where: condition }),
        ])


        const total_pages = Math.ceil(total_count / take) || 0

        res.json({ data, total_pages })

    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

export const updateDonation = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await req.body
        await prisma.donation.update({
            where: { id },
            data,
        })
        res.json({ message: "Donation updated successfully" })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

export const deleteDonation = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.donation.delete({ where: { id } })
        res.json({ message: "Donation deleted successfully" })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}


export const getBloodBags = async (req, res) => {
    try {
        const { group } = req.params

        const data = await prisma.donation.findMany({
            where: {
                AND: [
                    { blood_group: group },
                    { status: "AVAILABLE" },
                    { expiry: { gt: new Date().toISOString().split('T')[0] } }
                ],
            },
            select: {
                id: true,
                bag: true
            }
        })

        return res.json(data)
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}