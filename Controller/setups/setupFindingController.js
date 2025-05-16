import prisma from '../../database/config.js'

export const createFindingCategory = async (req, res) => {
    try {
        const { name } = req.body
        await prisma.finding_Category.create({
            data: { name }
        })
        return res.send({
            message: "Record created successfully"
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



export const updateFindingCategory = async (req, res) => {
    try {
        const { name } = req.body
        const id = +req.params.id
        await prisma.finding_Category.update({
            where: { id },
            data: { name }
        })
        return res.send({
            message: "Record updated successfully"
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}

export const deleteFindingCategory = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.finding_Category.delete({
            where: { id },
        })
        return res.send({
            message: "Record deleted successfully"
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const getFindingCategoryDetails = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.finding_Category.findUnique({
            where: { id },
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


export const getFindingCategories = async (req, res) => {
    try {
        const data = await prisma.finding_Category.findMany()
        return res.send(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}




// Handlers for finding name


export const createFindingName = async (req, res) => {
    try {
        const { name, categoryId, description } = req.body
        await prisma.finding_Name.create({
            data: {
                categoryId: Number(categoryId),
                name,
                description
            }
        })

        return res.send({
            message: "Record created successfully"
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const updateFindingName = async (req, res) => {
    try {
        const id = +req.params.id
        const { name, categoryId, description } = req.body
        await prisma.finding_Name.update({
            where: { id },
            data: {
                categoryId: Number(categoryId),
                name,
                description
            }
        })

        return res.send({
            message: "Record updated successfully"
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const deleteFindingName = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.finding_Name.delete({
            where: { id },
        })

        return res.send({
            message: "Record deleted successfully"
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const getFindingNameDetails = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.finding_Name.findUnique({
            where: { id },
            include: {
                category: {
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


export const getFindingNames = async (req, res) => {
    try {
        const { categoryId } = req.query
        const condition = {}
        if (categoryId) condition.categoryId = Number(categoryId)

        const data = await prisma.finding_Name.findMany({
            where: condition,
            include: {
                category: {
                    select: {
                        name: true
                    }
                }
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
        prisma.$disconnect()
    }
}