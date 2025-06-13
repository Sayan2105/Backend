import { STATUS } from '@prisma/client'
import prisma from '../../database/config.js'
import { getPagination } from '../../helpers/pagination.js'






// tesrdjhtyuyggfugfyujhgbjhbmhbvjhjhbhjvhgugytfr7gijbytt
export const createBloodComponent = async (req, res) => {
    try {

        const { blood_group, bag, components } = req.body
        const mappedBody = components.map(item => ({ ...item, blood_group }))

        await prisma.$transaction([
            prisma.bloodComponent.createMany({
                data: mappedBody
            }),
            prisma.donation.update({
                where: { bag },
                data: { status: STATUS['USED'] }
            })
        ])

        return res.status(201).json({ message: "component created successfully" })

    } catch (error) {
        return res.status(400).json({ message: error.message })
    } finally {
        await prisma.$disconnect()
    }
}



export const getBloodComponents = async (req, res) => {
    try {
        const { page, limit, search } = req.query
        const condition = {}

        if (search) condition.OR = [
            { name: { contains: search } },
            { bag: { contains: search } },
            { blood_group: { contains: search } },
        ]

        const { take, skip } = getPagination(page, limit)

        const [data, toatl_count] = await prisma.$transaction([
            prisma.bloodComponent.findMany({
                where: condition,
                take,
                skip,
                orderBy: { id: 'desc' }
            })
        ])

        const total_pages = Math.ceil(toatl_count / take) || 0

        return res.status(200).json({ data, total_pages })

    } catch (error) {
        return res.status(400).json({ message: error.message })
    } finally {
        await prisma.$disconnect()
    }
}


export const deleteBloodComponent = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.bloodComponent.delete({
            where: { id }
        })
        return res.status(200).json({ message: "component deleted successfully" })
    } catch (error) {
        return res.status(400).json({ message: error.message })
    } finally {
        await prisma.$disconnect()
    }
}


export const getComponentBag = async (req, res) => {
    try {
        const { component } = req.params

        const data = await prisma.bloodComponent.findMany({
            where: {
                AND: [
                    { name: { contains: component } },
                    { status: STATUS['AVAILABLE'] }
                ]
            },
            select: { bag: true }
        })
        return res.status(200).json(data)
    } catch (error) {
        return res.status(400).json({ message: error.message })
    } finally {
        await prisma.$disconnect()
    }
}