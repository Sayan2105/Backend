import prisma from "../../database/config.js"
import { getPagination } from '../../helpers/pagination.js'


export const createDonor = async (req, res) => {
    try {
        const data = await req.body
        await prisma.donor.create({
            data,
        })

        res.status(201).json({ message: "Donor created successfully" })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}


export const getDonors = async (req, res) => {
    try {
        const { page, limit, search } = req.query

        const condition = {}

        if (search) condition.OR = [
            { name: { contains: search } },
            { dob: { contains: search } },
            { blood_group: { contains: search } },
            { gender: { contains: search } },
        ]

        const { take, skip } = getPagination(page, limit)

        const [data, total_count] = await prisma.$transaction([
            prisma.donor.findMany({
                where: condition,
                take,
                skip,
                orderBy: {
                    id: "desc",
                },
            }),
            prisma.donor.count({ where: condition }),
        ])


        const total_pages = Math.ceil(total_count / take) || 0

        res.json({ data, total_pages })

    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}



export const updateDonor = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await req.body
        await prisma.donor.update({
            where: { id },
            data,
        })
        res.json({ message: "Donor updated successfully" })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}


export const deleteDonor = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.donor.delete({ where: { id } })
        res.json({ message: "Donor deleted successfully" })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}