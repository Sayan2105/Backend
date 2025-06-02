import prisma from '../../../database/config.js'


export const createAnnualCalendar = async (req, res) => {
    try {
        const data = req.body
        await prisma.anuualCalendar.create({ data })
        res.status(201).json({ message: 'New annual calendar created successfully' })
    } catch (error) {
        res.status(500).json({ message: 'Error creating new annual calendar' })
    } finally {
        await prisma.$disconnect()
    }
}


export const getAllAnnualCalendar = async (req, res) => {
    try {
        const data = await prisma.anuualCalendar.findMany({
            orderBy: {
                id: 'desc',
            },
        })
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json({ message: 'Error getting all annual calendar' })
    } finally {
        await prisma.$disconnect()
    }
}


export const updateAnnualCalendar = async (req, res) => {
    try {
        const { id } = req.params
        const data = req.body
        await prisma.anuualCalendar.update({
            where: { id: +id, },
            data,
        })
        res.status(200).json({ message: 'Annual calendar updated successfully' })
    } catch (error) {
        res.status(500).json({ message: 'Error updating annual calendar' })
    } finally {
        await prisma.$disconnect()
    }
}



export const deleteAnnualCalendar = async (req, res) => {
    try {
        const { id } = req.params
        await prisma.anuualCalendar.delete({
            where: { id: +id, },
        })
        res.status(200).json({ message: 'Annual calendar deleted successfully' })
    } catch (error) {
        res.status(500).json({ message: 'Error deleting annual calendar' })
    } finally {
        await prisma.$disconnect()
    }
}