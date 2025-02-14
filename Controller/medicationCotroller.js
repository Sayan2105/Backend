
import prisma from '../database/config.js'

export const createMedication = async (req, res) => {
    try {
        const opdId = req.params.opdId
        const { medicineId, date, time, note, dose } = await req.body

        await prisma.opdMedication.create({
            data: {
                opdId,
                medicineId: +medicineId,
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



export const getMedications = async (req, res) => {
    try {

        const { opdId, date } = await req.query
        const condition = {}

        if (opdId) condition.opdId = +opdId

        if (date) condition.date = date


        const data = await prisma.opdMedication.findMany({
            where: condition,
            include: {
                medicine: {
                    select: {
                        name: true,
                        category: true,
                        unit: true
                    }
                }
            },
            orderBy: {
                date: 'asc'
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