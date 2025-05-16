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





// Handlers for Charge Types

export const createChargeType = async (req, res) => {
    try {
        const { charge_type } = req.body

        await prisma.charge_Type.create({
            data: { charge_type }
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



export const updateChargeType = async (req, res) => {
    try {
        const id = +req.params.id
        const { charge_type } = req.body
        await prisma.charge_Type.update({
            where: { id },
            data: { charge_type }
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



export const deleteChargeType = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.charge_Type.delete({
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



export const getChargeTypes = async (req, res) => {
    try {
        const { module } = req.query
        const condition = {}
        if (module) condition[module] = true // like ({opd : true})

        const data = await prisma.charge_Type.findMany({
            where: condition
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


export const getChargeTypeDetails = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.charge_Type.findUnique({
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



export const updateChargeTypeModule = async (req, res) => {
    try {
        const id = +req.params.id
        const data = req.body

        await prisma.charge_Type.update({
            where: { id },
            data: data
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



// API handlers for charge categories

export const createChargeCategory = async (req, res) => {
    try {
        const { chargeTypeId, category, description } = req.body
        await prisma.charge_Category.create({
            data: {
                chargeTypeId: Number(chargeTypeId),
                category,
                description
            }
        })
        return res.send({
            message: "Categroy created successfully"
        })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const updateCategory = async (req, res) => {
    try {
        const id = +req.params.id
        const { chargeTypeId, category, description } = req.body
        await prisma.charge_Category.update({
            where: { id },
            data: {
                chargeTypeId: Number(chargeTypeId),
                category,
                description
            }
        })
        return res.send({
            message: "Categroy updated successfully"
        })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const deleteCategory = async (req, res) => {
    try {
        const id = +req.params.id

        await prisma.charge_Category.delete({
            where: { id }
        })
        return res.send({
            message: "Categroy deleted successfully"
        })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}




export const getChargeCategories = async (req, res) => {
    try {
        const { chargeTypeId } = req.query
        const condition = {}
        if (chargeTypeId) condition.chargeTypeId = +chargeTypeId

        const data = await prisma.charge_Category.findMany({
            where: condition,
            include: {
                chargeType: {
                    select: {
                        charge_type: true
                    }
                }
            }
        })
        return res.send(data)
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getChargeCtaegoryDetails = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.charge_Category.findUnique({
            where: { id }
        })
        return res.send(data)
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}




// API handlers for charge Name

export const createChargeName = async (req, res) => {
    try {
        const { categoryId, name, unitId, taxId, tax_percentage, standard_charge, tpa, description } = req.body

        await prisma.charge_Name.create({
            data: {
                categoryId,
                name,
                unitId,
                taxId,
                tax_percentage,
                standard_charge,
                tpa,
                description
            }
        })

        return res.send({
            message: 'Charge Name created successfully'
        });

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const updateChargeName = async (req, res) => {
    try {
        const id = +req.params.id
        const { categoryId, name, unitId, taxId, tax_percentage, standard_charge, tpa, description } = req.body

        await prisma.charge_Name.update({
            where: { id },
            data: {
                categoryId,
                name,
                unitId,
                taxId,
                tax_percentage,
                standard_charge,
                tpa,
                description
            }
        })

        return res.send({
            message: "Charge name updated successfully"
        })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getChargeNames = async (req, res) => {
    try {

        const { page, search, limit } = req.query

        const condition = {}

        if (search) {
            !isNaN(search) ? condition.categoryId = +search
                :
                condition.OR = [
                    { name: { contains: search } },
                    {
                        chargeCategory: {
                            category: { contains: search }
                        }
                    }
                ]
        }


        // pagination
        const Page = +page || 1
        const Limit = +limit || 10
        const Skip = (Page - 1) * Limit


        const [data, total_count] = await prisma.$transaction([
            prisma.charge_Name.findMany({
                where: condition,
                include: {
                    chargeCategory: {
                        select: {
                            category: true,
                            chargeType: {
                                select: {
                                    id: true,
                                    charge_type: true
                                }
                            }
                        }
                    }
                },
                skip: Skip ? Skip : 0,
                take: Limit,
                orderBy: {
                    id: 'desc'
                }
            }),

            prisma.charge_Name.count()

        ])


        const total_pages = Math.ceil(total_count / Limit)

        return res.send({ data, total_pages })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}





export const getChargeNameDetails = async (req, res) => {
    try {

        const id = +req.params.id

        const data = await prisma.charge_Name.findUnique({
            where: { id },
            include: {
                chargeCategory: {
                    select: {
                        category: true,
                        chargeType: {
                            select: {
                                id: true,
                                charge_type: true
                            }
                        }
                    }
                }
            }
        })

        return res.send(data)

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}




export const deleteChargeName = async (req, res) => {
    try {

        const id = +req.params.id

        await prisma.charge_Name.delete({ where: { id } })

        return res.send({
            message: "Charge name deleted successfully"
        })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}