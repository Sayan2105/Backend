import prisma from '../../database/config.js'




export const createPathSampleCollection = async (req, res) => {
    try {

        const itemId = +req.params.itemId

        const { staffId, date, center } = req.body

        await prisma.pathSampleCollection.create({
            data: {
                itemId,
                staffId,
                date,
                center
            }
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


export const updatePathSampleCollection = async (req, res) => {
    try {

        const itemId = +req.params.itemId

        const { staffId, date, center } = req.body

        await prisma.pathSampleCollection.update({
            where: { itemId },
            data: {
                staffId,
                date,
                center
            }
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



export const getPathSampleCollectionDetails = async (req, res) => {
    try {

        const itemId = +req.params.itemId

        const data = await prisma.pathSampleCollection.findUnique({
            where: { itemId },
            include: {
                staff: {
                    select: { name: true }
                }
            }
        })

        return res.json(data)

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const deletePathSampleCollection = async (req, res) => {
    try {
        const itemId = +req.params.itemId
        await prisma.pathSampleCollection.delete({ where: { itemId } })
        return res.json({ message: 'Record deleted successfully' })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}
