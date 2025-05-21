import prisma from '../../database/config.js'
import { getPagination } from '../../helpers/pagination.js'


export const getSetupPatients = async (req, res) => {

    try {

        const { page, limit, search } = await req.query

        const condition = {};


        if (search) {
            if (!isNaN(search)) {
                condition.id = +search
            } else {
                condition.OR = [
                    { name: { contains: search } },
                    { gender: { contains: search } },
                ]
            }
        }

        const { skip, take } = getPagination(page, limit)


        const [data, total_count] = await prisma.$transaction([
            prisma.patient.findMany({
                where: condition,
                select: {
                    id: true,
                    name: true,
                    gender: true,
                    dob: true,
                    email: true,
                    phone: true,
                    age: true,
                    guardian_name: true,
                    blood_group: true,
                    image: true,
                    isAlive: true,
                },
                skip,
                take,
                orderBy: {
                    createdAt: 'desc'
                }
            }),

            prisma.patient.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / take)

        return res.json({ data, total_pages })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}