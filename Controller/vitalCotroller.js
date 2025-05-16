import prisma from '../database/config.js'

export const createVital = async (req, res) => {
    try {

        const { ipdId, opdId } = await req.query

        const { date, setup_VitalId, value } = await req.body

        await prisma.vitals.create({
            data: {
                ipdId,
                opdId,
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

        const { opdId, ipdId, search } = await req.query

        const condition = { ipdId, opdId }

        if (search) condition.date = search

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

        return res.json(data)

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