
import prisma from '../database/config.js'

export const createMedication = async (req, res) => {
    try {
        const opdId = req.params.opdId
        const { medicineId, categoryId, date, time, note, dose } = await req.body

        console.log(opdId);


        await prisma.opdMedication.create({
            data: {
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
        const { medicineId, date, time, note, dose } = await req.body
        await prisma.opdMedication.update({
            where: { id },
            data: {
                medicineId: +medicineId,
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

        const { opdId, date, limit, page } = await req.query
        const condition = { opdId }

        if (date) condition.date = date

        // pagination
        const Page = +page || 1
        const Limit = +limit || 10
        const Skip = (Page - 1) * Limit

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
                skip: Skip,
                take: Limit,
                orderBy: {
                    date: 'desc'
                }
            }),
            prisma.opdMedication.count({ where: condition })
        ])


        const total_pages = Math.ceil(total_count / Limit)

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