import prisma from "../../../database/config.js";


export const createDesignation = async (req, res) => {
    try {

        const { name } = req.body
        await prisma.designation.create({
            data: { name }
        })
        return res.json({
            message: 'Record saved successfully'
        })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}

// designation
export const getDesignations = async (req, res) => {
    try {

        const data = await prisma.designation.findMany()

        return res.json(data)

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}

export const deleteDesignation = async (req, res) => {
    try {

        const id = +req.params.id
        await prisma.designation.delete({ where: { id } })
        return res.json({ message: 'Record deleted successfully' })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}

export const updateDesignation = async (req, res) => {
    try {

        const id = +req.params.id
        const { name } = req.body

        await prisma.designation.update({
            where: { id },
            data: { name }
        })

        return res.json({
            message: 'Record updated successfully'
        })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}