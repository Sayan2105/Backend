import prisma from '../../database/config.js'



// CHARGE UNIT SECTION

export const createChargeUnit = async (req, res) => {
    try {

        const { unit_type } = req.body

        await prisma.charge_Unit.create({
            data: { unit_type }
        })

        return res.send({
            message: 'Record saved successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const deleteUnit = async (req, res) => {
    try {

        const id = +req.params.id

        await prisma.charge_Unit.delete({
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



export const updateUnit = async (req, res) => {
    try {
        const id = +req.params.id
        const { unit_type } = req.body

        await prisma.charge_Unit.update({
            where: { id },
            data: { unit_type }
        })

        return res.send({
            message: 'Record update successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getChargeUnits = async (req, res) => {
    try {
        const data = await prisma.charge_Unit.findMany()
        return res.send(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getChargeUnitDEtails = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.charge_Unit.findUnique({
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






// Handlers for tax section



export const createTax = async (req, res) => {
    try {

        const { name, percentage } = req.body

        await prisma.charge_Tax.create({
            data: {
                name,
                percentage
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
        await prisma.$disconnect()
    }
}


export const upadteTax = async (req, res) => {
    try {
        const id = +req.params.id
        const { name, percentage } = req.body

        await prisma.charge_Tax.update({
            where: { id },
            data: {
                name,
                percentage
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
        await prisma.$disconnect()
    }
}



export const deleteTax = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.charge_Tax.delete({
            where: { id }
        })

        return res.send({
            message: "Record deleted successfully"
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getTaxDetails = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.charge_Tax.findUnique({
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




export const getTaxesList = async (req, res) => {
    try {
        const data = await prisma.charge_Tax.findMany()
        return res.send(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}
