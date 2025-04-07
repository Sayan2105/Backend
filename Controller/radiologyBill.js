import prisma from '../database/config.js'
import { getPagination } from '../helpers/pagination.js'
import { uID } from '../helpers/uidGenerator.js'
import { roleBasedCondition } from '../utils/roleBasedCondition.js'


//  Radiology Bill

export const createRadiologyBill = async (req, res) => {
    try {

        const { doctor, opdId, patientId, date, previousReportValue, additionalTax, discount, net_amount, payment_mode, note, tests } = req.body

        const id = uID('RBNO')

        await prisma.radiologyBill.create({
            data: {
                id,
                doctor,
                opdId,
                patientId,
                date,
                previousReportValue,
                additionalTax,
                discount,
                net_amount,
                payment_mode,
                note,
                RadiologyBillItems: {
                    create: tests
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



export const updateRadiologyBill = async (req, res) => {
    try {

        const id = req.params.id
        const { doctor, opdId, patientId, date, previousReportValue, additionalTax, discount, net_amount, payment_mode, note, tests } = req.body

        await prisma.radiologyBill.update({
            where: { id },
            data: {
                doctor,
                opdId,
                patientId,
                date,
                previousReportValue,
                additionalTax,
                discount,
                net_amount,
                payment_mode,
                note,
                RadiologyBillItems: {
                    deleteMany: {}, // Deletes all related tests to bill
                    create: tests
                }
            }
        })

        return res.json({
            message: 'Bill updated successfully'
        })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getRadiologyBills = async (req, res) => {
    try {

        const { page, limit, search } = req.query

        const condition = roleBasedCondition(req) || {}

        if (search) {
            !isNaN(search) ? condition.patientId = +search
                : condition.OR = [
                    { date: { contains: search } },
                    { opdId: search },
                    { doctor: { contains: search } },
                    { patient: { name: { contains: search } } },
                ]
        }

        const { skip, take } = getPagination(page, limit)

        const [data, total_count] = await prisma.$transaction([
            prisma.radiologyBill.findMany({
                where: condition,
                select: {
                    id: true,
                    doctor: true,
                    opdId: true,
                    patientId: true,
                    patient: {
                        select: { name: true }
                    },
                    date: true,
                    additionalTax: true,
                    discount: true,
                    net_amount: true,
                    payment_mode: true,
                },
                skip,
                take,
                orderBy: { createdAt: 'desc' },
            }),
            prisma.radiologyBill.count({ where: condition })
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



export const deleteRadiologyBill = async (req, res) => {
    try {
        const id = req.params.id
        await prisma.radiologyBill.delete({ where: { id } })
        return res.json({ message: 'Bill deleted successfully' })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getRadiologyBillDetails = async (req, res) => {
    try {

        const id = req.params.id

        const data = await prisma.radiologyBill.findUnique({
            where: { id },
            include: {
                patient: {
                    select: { name: true, age: true, gender: true, blood_group: true }
                },
                RadiologyBillItems: {
                    select: {
                        id: true,
                        testNameId: true,
                        reportDays: true,
                        reportDate: true,
                        tax: true,
                        amount: true,
                        testName: { select: { name: true } },
                        RadioSampleCollection: true,
                        RadiologyReport: {
                            select: { id: true }
                        }
                    }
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




//  Radiology Sample Collection

export const createRadiologySampleCollection = async (req, res) => {
    try {

        const itemId = +req.params.itemId

        const { staffId, date, center } = req.body

        await prisma.radioSampleCollection.create({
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


export const updateRadiologySampleCollection = async (req, res) => {
    try {

        const itemId = +req.params.itemId

        const { staffId, date, center } = req.body

        await prisma.radioSampleCollection.update({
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



export const getRadioSampleCollectionDetails = async (req, res) => {
    try {

        const itemId = +req.params.itemId

        const data = await prisma.radioSampleCollection.findUnique({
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








// Radiology Report

export const createRadiologyReport = async (req, res) => {
    try {

        const itemId = +req.params.itemId

        const { staffId, date, result, report } = req.body

        await prisma.radiologyReport.create({
            data: {
                itemId,
                staffId,
                date,
                result,
                reportValues: {
                    create: report
                }
            }
        })


        return res.json({ message: 'Record created successfully' })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


// getting from item id coz it is also unique

export const getRadiologyReportDetails = async (req, res) => {
    try {
        const itemId = +req.params.itemId
        const data = await prisma.radiologyReport.findUnique({
            where: { itemId },
            include: {
                reportValues: {
                    select: {
                        parameterId: true,
                        parameter: {
                            select: {
                                id: true,
                                name: true,
                                note: true,
                                from: true,
                                to: true,
                                unit: {
                                    select: { name: true }
                                },
                            }
                        },
                        reportValue: true
                    }
                },
                staff: {
                    select: { name: true }
                },
                item: {
                    select: {
                        testNameId: true,
                        testName: { select: { name: true } }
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



export const updateRadiologyReport = async (req, res) => {
    try {
        const itemId = +req.params.itemId

        const { staffId, date, result, report } = req.body

        await prisma.radiologyReport.update({
            where: { itemId },
            data: {
                staffId,
                date,
                result,
                reportValues: {
                    deleteMany: {}, // Deletes all related report values
                    create: report
                }
            }
        })
        return res.json({ message: 'Record updated successfully' })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}