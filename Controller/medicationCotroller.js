
import prisma from '../database/config.js'
import { getPagination } from '../helpers/pagination.js'
import { roleBasedCondition } from '../utils/roleBasedCondition.js'


export const createMedication = async (req, res) => {
    try {

        const { opdId, ipdId } = req.query
        const { medicineId, categoryId, date, time, note, dose } = await req.body

        await prisma.opdMedication.create({
            data: {
                ipdId,
                opdId,
                categoryId,
                medicineId,
                date,
                time,
                dose,
                note
            }
        })

        return res.send({
            message: 'Dose added successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const updateMedication = async (req, res) => {
    try {
        const id = +req.params.id
        const { medicineId, categoryId, date, time, note, dose } = await req.body
        await prisma.opdMedication.update({
            where: { id },
            data: {
                medicineId: +medicineId,
                categoryId,
                date,
                time,
                dose,
                note
            }
        })

        return res.send({
            message: 'Dose updated successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



export const getMedications = async (req, res) => {
    try {

        const { opdId, ipdId, search, limit, page } = await req.query

        const condition = { opdId, ipdId }

        if (search) condition.date = search

        // pagination

        const { take, skip } = getPagination(page, limit)

        const [data, total_count] = await prisma.$transaction([
            prisma.opdMedication.findMany({
                where: condition,
                include: {
                    category: {
                        select: {
                            id: true,
                            name: true
                        }
                    },
                    medicine: {
                        select: {
                            name: true,
                            unit: true
                        }
                    }
                },
                skip,
                take,
                orderBy: {
                    id: 'desc'
                }
            }),
            prisma.opdMedication.count({ where: condition })
        ])


        const total_pages = Math.ceil(total_count / take) || 0

        return res.json({ data, total_pages })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



export const deleteMedication = async (req, res) => {
    try {

        const id = await +req.params.id

        await prisma.opdMedication.delete({
            where: { id }
        })

        return res.send({
            message: 'Medication deleted successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const getMedicationDetails = async (req, res) => {
    try {

        const id = await +req.params.id

        const data = await prisma.opdMedication.findUnique({
            where: { id },
            include: {
                medicine: {
                    select: {
                        name: true,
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
        prisma.$disconnect()
    }
}