import prisma from '../database/config.js'


export const createCharge = async (req, res) => {
    try {

        const caseId = await +req.params.caseId

        const { charge } = await req.body

        const mappedCharges = charge.map(item => ({
            caseId,
            ...item,
        }))

        await prisma.charge.createMany({
            data: mappedCharges
        })


        return res.send({
            message: 'Charge created successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}




export const deleteCharge = async (req, res) => {
    try {

        const id = await +req.params.id

        await prisma.charge.delete({
            where: { id }
        })

        return res.send({
            message: 'Record deleted successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const updateCharge = async (req, res) => {
    try {

        const id = await +req.params.id

        const { charge } = await req.body

        // cause here array of object will be come
        const extractedObject = charge[0]

        await prisma.charge.update({
            where: { id },
            data: extractedObject
        })

        return res.send({
            message: 'Record updated successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getChargesList = async (req, res) => {
    try {

        const { caseId, date } = req.query

        const condition = { caseId: +caseId } // static

        if (date) condition.date = date

        const data = await prisma.charge.findMany({
            where: condition,
            select: {
                id: true,
                date: true,
                name: true,
                charge_type: true,
                tpa: true,
                amount: true,
                net_amount: true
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



export const getChargeDEtails = async (req, res) => {
    try {

        const id = +req.params.id

        const data = await prisma.charge.findUnique({
            where: { id }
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