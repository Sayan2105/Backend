import prisma from '../../database/config.js'
import { getPagination } from '../../helpers/pagination.js'


//  radiology unit

export const createRadiologyUnit = async (req, res) => {
    try {

        const { name } = req.body

        await prisma.radiologyUnit.create({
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


export const getRadiologyUnits = async (req, res) => {
    try {

        const data = await prisma.radiologyUnit.findMany()

        return res.json(data)

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const deleteRadiologyUnit = async (req, res) => {
    try {

        const id = +req.params.id
        await prisma.radiologyUnit.delete({ where: { id } })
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

export const createRadiologyParameter = async (req, res) => {
    try {

        const { name, unitId, from, to, note } = req.body

        await prisma.radiologyParameter.create({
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


export const getRadiologyParameters = async (req, res) => {
    try {

        const data = await prisma.radiologyParameter.findMany({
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


export const deleteRadiologyParameter = async (req, res) => {
    try {

        const id = +req.params.id
        await prisma.radiologyParameter.delete({ where: { id } })
        return res.json({ message: 'Record deleted successfully' })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const updateRadiologyParameter = async (req, res) => {
    try {

        const id = +req.params.id
        const { name, unitId, from, to, note } = req.body

        await prisma.radiologyParameter.update({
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


export const getRadiologyParameterDetails = async (req, res) => {
    try {

        const id = +req.params.id
        const data = await prisma.radiologyParameter.findUnique({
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


export const createRadiologyCategory = async (req, res) => {
    try {

        const { name } = req.body

        await prisma.radiologyCategory.create({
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




export const getRadiologyCategories = async (req, res) => {
    try {

        const data = await prisma.radiologyCategory.findMany()

        return res.json(data)

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const deleteRadiologyCategory = async (req, res) => {
    try {

        const id = +req.params.id
        await prisma.radiologyCategory.delete({ where: { id } })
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

export const createRadiologyTestName = async (req, res) => {
    try {

        const { name, shortName, testType, method, categoryId, reportDays, chargeTypeId, chargeCategoryId, chargeNameId, standardCharge, tax, amount, parameters } = req.body

        await prisma.radiologyTestName.create({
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
                RadioTestNameParameter: {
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



export const getRadiologyTestNames = async (req, res) => {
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
            prisma.radiologyTestName.findMany({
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


export const deleteRadiologyTestName = async (req, res) => {
    try {

        const id = +req.params.id
        await prisma.radiologyTestName.delete({ where: { id } })
        return res.json({ message: 'Record deleted successfully' })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const getRadiologyTestNameDetails = async (req, res) => {
    try {

        const id = +req.params.id
        const data = await prisma.radiologyTestName.findUnique({
            where: { id },
            include: {
                category: true,
                RadioTestNameParameter: true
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



export const updateRadiologyTestName = async (req, res) => {
    try {

        const id = +req.params.id
        const { name, shortName, testType, method, categoryId, reportDays, chargeTypeId, chargeCategoryId, chargeNameId, standardCharge, tax, amount, parameters } = req.body

        await prisma.radiologyTestName.update({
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
                RadioTestNameParameter: {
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

export const getRadioTestParameters = async (req, res) => {
    try {

        const testId = +req.params.testId

        const data = await prisma.radioTestNameParameter.findMany({
            where: { radioTestId: testId },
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