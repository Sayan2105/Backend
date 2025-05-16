import prisma from '../../database/config.js'

export const createSetupVital = async (req, res) => {
    try {
        const { name, from, to, unit } = req.body

        await prisma.setup_Vital.create({
            data: {
                name,
                from,
                to,
                unit
            }
        })

        res.json({
            message: "Record created successfully"
        })

    } catch (error) {
        res.status(401).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}


export const updateSetupVital = async (req, res) => {
    try {

        const id = +req.params.id
        const { name, from, to, unit } = req.body

        await prisma.setup_Vital.update({
            where: { id },
            data: {
                name,
                from,
                to,
                unit
            }
        })

        res.json({
            message: "Record updated successfully"
        })

    } catch (error) {
        res.status(401).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}


export const deleteSetupVital = async (req, res) => {
    try {

        const id = +req.params.id
        const { name, from, to, unit } = req.body

        await prisma.setup_Vital.delete({ where: { id } })

        res.json({
            message: "Record deleted successfully"
        })

    } catch (error) {
        res.status(401).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}


export const getSetupVitalDetails = async (req, res) => {
    try {

        const id = +req.params.id

        const data = await prisma.setup_Vital.findUnique({ where: { id } })

        res.json(data)

    } catch (error) {
        res.status(401).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}


export const getSetupVitals = async (req, res) => {
    try {

        const data = await prisma.setup_Vital.findMany()

        res.json(data)

    } catch (error) {
        res.status(401).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}