import prisma from '../../database/config.js'

export const createOperationCategory = async (req, res) => {
    try {
        const { name } = req.body
        await prisma.operation_Category.create({
            data: { name }
        })

        return res.send({
            message: "Category created successfully"
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const updateOperationCategory = async (req, res) => {
    try {
        const { name } = req.body
        const id = +req.params.id
        await prisma.operation_Category.update({
            where: { id },
            data: { name }
        })

        return res.send({
            message: "Category updated successfully"
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const deleteOperationCategory = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.operation_Category.delete({
            where: { id }
        })

        return res.send({
            message: "Category deleted successfully"
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const getOperationCategoryDetails = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.operation_Category.findUnique({
            where: { id }
        })

        return res.send(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const getOperationCategories = async (req, res) => {
    try {
        const data = await prisma.operation_Category.findMany()
        return res.send(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}




// Handlers for OperationNmaes

export const createOperationName = async (req, res) => {
    try {
        const { name, categoryId } = req.body
        await prisma.operation_Name.create({
            data: {
                name,
                categoryId: Number(categoryId)
            }
        })
        return res.send({
            message: "Opeartion Name created successfully"
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}



export const updateOperationName = async (req, res) => {
    try {
        const { name, categoryId } = req.body
        const id = +req.params.id
        await prisma.operation_Name.update({
            where: { id },
            data: {
                name,
                categoryId: Number(categoryId)
            }
        })
        return res.send({
            message: "Record updated successfully"
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}

export const deleteOperationName = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.operation_Name.delete({
            where: { id }
        })
        return res.send({
            message: "Record deleted successfully"
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const getOperationNameDetails = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.operation_Name.findUnique({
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
    }
}

export const getOperationNames = async (req, res) => {
    try {

        const { categoryId } = req.query
        const condition = {}
        if (categoryId) condition.categoryId = +categoryId

        const data = await prisma.operation_Name.findMany({
            where: condition,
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
    }
}