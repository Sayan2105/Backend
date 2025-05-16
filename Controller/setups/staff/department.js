import prisma from "../../../database/config.js";


export const createDepartment = async (req, res) => {
    try {

        const { name } = req.body
        await prisma.department.create({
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


// department
export const getDepartments = async (req, res) => {
    try {

        const data = await prisma.department.findMany()

        return res.json(data)

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const deleteDepartment = async (req, res) => {
    try {

        const id = +req.params.id
        await prisma.department.delete({ where: { id } })
        return res.json({ message: 'Record deleted successfully' })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}

export const updateDepartment = async (req, res) => {
    try {

        const id = +req.params.id
        const { name } = req.body

        await prisma.department.update({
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