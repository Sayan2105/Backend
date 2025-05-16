import prisma from '../../../database/config.js'


export const createSpecialization = async (req, res) => {
    try {

        const { name } = req.body
        await prisma.specialization.create({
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

export const getSpecializations = async (req, res) => {
    try {

        const data = await prisma.specialization.findMany()

        return res.json(data)

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const deleteSpecialization = async (req, res) => {
    try {

        const id = +req.params.id
        await prisma.specialization.delete({ where: { id } })
        return res.json({ message: 'Record deleted successfully' })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const updateSpecialization = async (req, res) => {
    try {

        const id = +req.params.id
        const { name } = req.body

        await prisma.specialization.update({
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