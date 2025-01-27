import prisma from '../database/config.js'

export const createTimeline = async (req, res) => {
    try {

        const { patientId, caseId } = await req.params

        const { title, date, description } = await req.body

        await prisma.timeline.create({
            data: {
                patientId: Number(patientId),
                caseId: Number(caseId),
                title,
                date,
                description
            }
        })

        return res.send({
            message: 'Timeline created successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getTimeLines = async (req, res) => {
    try {

        const { caseId, patientId } = await req.query
        const condition = {}

        if (caseId) condition.caseId = +caseId
        if (patientId) condition.patientId = +patientId

        const data = await prisma.timeline.findMany({
            where: condition,
            select: {
                id: true,
                date: true,
                title: true,
                description: true
            },
            orderBy: {
                id: 'desc'
            }
        })

        return res.send(data)

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const deleteTimeline = async (req, res) => {
    try {

        const id = await +req.params.id

        await prisma.timeline.delete({
            where: { id }
        })

        return res.send({
            message: 'Timeline deleted successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}




export const updateTimeline = async (req, res) => {
    try {

        const id = await + req.params.id
        const { date, title, description } = await req.body

        await prisma.timeline.update({
            where: { id },
            data: {
                date,
                title,
                description
            }
        })

        return res.send({
            message: "Timeline updated successfully"
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getTimeLineDetails = async (req, res) => {
    try {

        const id = +req.params.id

        const data = await prisma.timeline.findFirst({
            where: { id },
            select: {
                id: true,
                date: true,
                title: true,
                description: true
            },
        })

        res.send(data)

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}