import prisma from '../../database/config.js'
import { getPagination } from '../../helpers/pagination.js'


//  radiology unit

export const createPathologyUnit = async (req, res) => {
    try {

        const { name } = req.body

        await prisma.pathologyUnit.create({
            data: { name }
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


export const getPathologyUnits = async (req, res) => {
    try {

        const data = await prisma.pathologyUnit.findMany()

        return res.json(data)

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const deletePathologyUnit = async (req, res) => {
    try {

        const id = +req.params.id
        await prisma.pathologyUnit.delete({ where: { id } })
        return res.json({ message: 'Record deleted successfully' })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



//  radiology Parameter

export const createPathologyParameter = async (req, res) => {
    try {

        const { name, unitId, from, to, note } = req.body

        await prisma.pathologyParameter.create({
            data: { name, unitId, from, to, note }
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


export const getPathologyParameters = async (req, res) => {
    try {

        const data = await prisma.pathologyParameter.findMany({
            include: {
                unit: true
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


export const deletePathologyParameter = async (req, res) => {
    try {

        const id = +req.params.id
        await prisma.pathologyParameter.delete({ where: { id } })
        return res.json({ message: 'Record deleted successfully' })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const updatePathologyParameter = async (req, res) => {
    try {

        const id = +req.params.id
        const { name, unitId, from, to, note } = req.body

        await prisma.pathologyParameter.update({
            where: { id },
            data: { name, unitId, from, to, note }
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


export const getPathologyParameterDetails = async (req, res) => {
    try {

        const id = +req.params.id
        const data = await prisma.pathologyParameter.findUnique({
            where: { id },
            include: {
                unit: true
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





//  radiology category


export const createPathologyCategory = async (req, res) => {
    try {

        const { name } = req.body

        await prisma.pathologyCategory.create({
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




export const getPathologyCategories = async (req, res) => {
    try {

        const data = await prisma.pathologyCategory.findMany()

        return res.json(data)

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const deletePathologyCategory = async (req, res) => {
    try {

        const id = +req.params.id
        await prisma.pathologyCategory.delete({ where: { id } })
        return res.json({ message: 'Record deleted successfully' })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}




// radiology testName

export const createPathylogyTestName = async (req, res) => {
    try {

        const { name, shortName, testType, method, categoryId, reportDays, chargeTypeId, chargeCategoryId, chargeNameId, standardCharge, tax, amount, parameters } = req.body

        await prisma.pathylogyTestName.create({
            data: {
                name,
                shortName,
                testType,
                method,
                categoryId,
                reportDays,
                chargeTypeId,
                chargeCategoryId,
                chargeNameId,
                standardCharge,
                tax,
                amount,
                PathTestNameParameter: {
                    create: parameters
                }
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



export const getPathylogyTestNames = async (req, res) => {
    try {

        const { page, limit, search } = req.query

        const condition = {}

        if (search) condition.OR = [
            { name: { contains: search } },
            { shortName: { contains: search } },
            { category: { name: { contains: search } } }
        ]

        const { skip, take } = getPagination(page, limit)


        const [data, total_count] = await prisma.$transaction([
            prisma.pathylogyTestName.findMany({
                where: condition,
                select: {
                    id: true,
                    name: true,
                    shortName: true,
                    testType: true,
                    categoryId: true,
                    reportDays: true,
                    standardCharge: true,
                    tax: true,
                    amount: true,
                    category: {
                        select: {
                            name: true
                        }
                    }
                },
                skip,
                take,
                orderBy: { id: 'desc' },
            }),
            prisma.radiologyTestName.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / take)

        return res.json({ data, total_pages })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const deletePathylogyTestName = async (req, res) => {
    try {

        const id = +req.params.id
        await prisma.pathylogyTestName.delete({ where: { id } })
        return res.json({ message: 'Record deleted successfully' })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const getPathylogyTestNameDetails = async (req, res) => {
    try {

        const id = +req.params.id
        const data = await prisma.pathylogyTestName.findUnique({
            where: { id },
            include: {
                category: true,
                PathTestNameParameter: true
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



export const updatePathylogyTestName = async (req, res) => {
    try {

        const id = +req.params.id
        const { name, shortName, testType, method, categoryId, reportDays, chargeTypeId, chargeCategoryId, chargeNameId, standardCharge, tax, amount, parameters } = req.body

        await prisma.pathylogyTestName.update({
            where: { id },
            data: {
                name,
                shortName,
                testType,
                method,
                categoryId,
                reportDays,
                chargeTypeId,
                chargeCategoryId,
                chargeNameId,
                standardCharge,
                tax,
                amount,
                PathTestNameParameter: {
                    deleteMany: {}, // Deletes all related parameters
                    create: parameters // Creates new parameters
                }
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



// Radiology test name parameter (getting this to bind with radiology report)

export const getPathTestParameters = async (req, res) => {
    try {

        const testId = +req.params.testId

        const data = await prisma.pathTestNameParameter.findMany({
            where: { pathTestId: testId },
            include: {
                parameter: {
                    select: {
                        name: true,
                        note: true,
                        from: true,
                        to: true,
                        unit: {
                            select: { name: true }
                        },
                    }
                },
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