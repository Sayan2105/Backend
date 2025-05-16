import prisma from '../database/config.js'
import { getPagination } from '../helpers/pagination.js'


export const createConsultantReg = async (req, res) => {
    try {
        const { ipdId } = req.query
        const { doctorId, applied_date, consultant_date, instructions } = req.body
        await prisma.ipdConsultantRegister.create({
            data: {
                ipdId,
                doctorId,
                applied_date,
                consultant_date,
                instructions
            }
        });
        return res.json({
            message: 'Consultant Register created successfully'
        })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const getConsultantRegs = async (req, res) => {
    try {
        const { page, limit, search, ipdId } = req.query
        const { take, skip } = getPagination(page, limit)

        const condition = { ipdId }

        if (search) condition.OR = [
            { doctor: { name: { contains: search } } },
            { applied_date: { contains: search } },
            { consultant_date: { contains: search } },
        ]

        const [data , total_count] = await prisma.$transaction([
            prisma.ipdConsultantRegister.findMany({
                where: condition,
                include: {
                    doctor: {
                        select: {
                            name: true
                        }
                    }
                },
                skip,
                take,
                orderBy: {
                    createdAt: 'desc'
                }
            }),
            prisma.ipdConsultantRegister.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / take) || 0

        return res.json({data , total_pages})

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const updateConsulatntReg = async (req, res) => {
    try {
        const id = +req.params.id
        const { doctorId, applied_date, consultant_date, instructions } = req.body
        await prisma.ipdConsultantRegister.update({
            where: { id },
            data: {
                doctorId,
                applied_date,
                consultant_date,
                instructions
            }
        })
        return res.json({
            message: 'Consultant Register updated successfully'
        })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



export const deleteConsultantReg = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.ipdConsultantRegister.delete({
            where: { id }
        })
        return res.json({
            message: 'Consultant Register deleted successfully'
        })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}