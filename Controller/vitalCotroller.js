import prisma from '../database/config.js'

export const createVital = async (req, res) => {
    try {

        const { patientId, opdId } = await req.params

        const { date, setup_VitalId, value } = await req.body

        await prisma.vitals.create({
            data: {
                opdId,
                patientId: Number(patientId),
                date,
                setup_VitalId,
                value
            }
        })

        return res.send({
            message: 'Vital added successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const getVitals = async (req, res) => {
    try {

        const { opdId, date } = await req.query
        const condition = {}

        if (opdId) condition.opdId = opdId // opdid is string

        if (date) condition.date = date

        const data = await prisma.vitals.findMany({
            where: condition,
            include: {
                vital: {
                    select: {
                        name: true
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



export const deleteVital = async (req, res) => {
    try {

        const id = await +req.params.id

        await prisma.vitals.delete({
            where: { id }
        })

        return res.send({
            message: 'Vital deleted successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}