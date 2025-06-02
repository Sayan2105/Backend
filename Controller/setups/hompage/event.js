import prisma from '../../../database/config.js'
import { getPagination } from '../../../helpers/pagination.js'


export const createHomepageEvent = async (req, res) => {
    try {
        const { title, description, date } = req.body
        await prisma.homepageEvent.create({
            data: {
                title,
                description,
                date
            }
        })
        res.status(200).json({ message: "Event created successfully" })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

export const getHomepageEvents = async (req, res) => {
    try {
        const { page, limit, search } = req.query
        const condition = {}
        if (search) condition.date = { contains: search }

        const { take, skip } = getPagination(page, limit)

        const [data, count] = await prisma.$transaction([
            prisma.homepageEvent.findMany({
                where: condition,
                take,
                skip,
                orderBy: { date: "asc" }
            }),
            prisma.homepageEvent.count({ where: condition })
        ])


        const total_pages = Math.ceil(count / take) || 0

        res.status(200).json({ data, total_pages })

    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}

export const updateHomepageEvent = async (req, res) => {
    try {
        const id = +req.params.id
        const { title, description, date } = req.body
        await prisma.homepageEvent.update({
            where: { id },
            data: {
                title,
                description,
                date
            }
        })
        res.status(200).json({ message: "Event updated successfully" })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}


export const deleteHomepageEvent = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.homepageEvent.delete({
            where: { id }
        })
        res.status(200).json({ message: "Event deleted successfully" })
    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}