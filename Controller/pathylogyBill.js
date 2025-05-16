import prisma from '../database/config.js'
import { getPagination } from '../helpers/pagination.js'
import { uID } from '../helpers/uidGenerator.js'
import { roleBasedCondition } from '../utils/roleBasedCondition.js'


//  Radiology Bill

export const createPathologyBill = async (req, res) => {
    try {

        const { doctor, moduleId, patientId, date, previousReportValue, additionalTax, discount, net_amount, payment_mode, note, tests } = req.body

        const id = uID('PBNO')

        await prisma.pathologyBill.create({
            data: {
                id,
                doctor,
                moduleId,
                patientId,
                date,
                previousReportValue,
                additionalTax,
                discount,
                net_amount,
                payment_mode,
                note,
                PathologyBillItems: {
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



export const updatePathologyBill = async (req, res) => {
    try {

        const id = req.params.id
        const { tests, ...rest } = req.body


        const currentItems = await prisma.pathologyBillItem.findMany({
            where: { billId: id },
            select: {
                testNameId: true,
            }
        })

        if (!currentItems) {
            return res.status(400).send({
                message: 'Bill not found'
            })
        }


        // for updating new and deleting excluded items
        const exsitingIds = new Set(currentItems.map(item => item.testNameId))
        const itemsToDelete = currentItems.filter(item => !tests.some(test => test.testNameId === item.testNameId))
        const newItems = tests.filter(item => !exsitingIds.has(item.testNameId)) // retrieve new items only


        await prisma.$transaction(async (tx) => {

            await tx.pathologyBill.update({
                where: { id },
                data: rest
            })

            if (itemsToDelete.length > 0) {
                await tx.pathologyBillItem.deleteMany({
                    where: { billId: id, testNameId: { in: itemsToDelete.map(item => item.testNameId) } }
                })
            }


            if (newItems.length > 0) {
                await tx.pathologyBillItem.createMany({
                    data: newItems.map(item => ({ ...item, billId: id }))
                })
            }

            return res.json({
                message: 'Bill updated successfully'
            })
        })


    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getPathologyBills = async (req, res) => {
    try {

        const { page, limit, search } = req.query

        const condition = roleBasedCondition(req, true) || {}

        if (search) {
            !isNaN(search) ? condition.patientId = +search
                : condition.OR = [
                    { id: { contains: search } },
                    { date: { contains: search } },
                    { moduleId: search },
                    { doctor: { contains: search } },
                    { patient: { name: { contains: search } } },
                ]
        }

        const { skip, take } = getPagination(page, limit)

        const [data, total_count] = await prisma.$transaction([
            prisma.pathologyBill.findMany({
                where: condition,
                select: {
                    id: true,
                    doctor: true,
                    moduleId: true,
                    patientId: true,
                    patient: {
                        select: { name: true, gender: true, image: true }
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
            prisma.pathologyBill.count({ where: condition })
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



export const deletePathologyBill = async (req, res) => {
    try {
        const id = req.params.id
        await prisma.pathologyBill.delete({ where: { id } })
        return res.json({ message: 'Bill deleted successfully' })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getPathologyBillDetails = async (req, res) => {
    try {

        const id = req.params.id

        const data = await prisma.pathologyBill.findUnique({
            where: { id },
            include: {
                patient: {
                    select: { name: true, age: true, gender: true, blood_group: true, address: true, email: true, phone: true }
                },
                PathologyBillItems: {
                    select: {
                        id: true,
                        testNameId: true,
                        reportDays: true,
                        reportDate: true,
                        tax: true,
                        amount: true,
                        testName: { select: { name: true } },
                        PathSampleCollection: true,
                        PathologyReport: {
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



export const getPathologyBillItems = async (req, res) => {
    try {
        const { moduleId } = req.params

        const { search } = req.query
        const condition = { moduleId }


        if (search) condition.OR = [
            { PathologyBillItems: { some: { testName: { name: { contains: search } } } } },
            { PathologyBillItems: { some: { reportDate: { contains: search } } } },
        ]


        const data = await prisma.pathologyBill.findMany({
            where: condition,
            select: {
                PathologyBillItems: {
                    select: {
                        id: true,
                        reportDays: true,
                        reportDate: true,
                        testName: { select: { name: true } },
                        PathSampleCollection: {
                            select: { id: true }
                        },
                        PathologyReport: {
                            select: { id: true, }
                        }
                    }
                }
            },
            orderBy: { id: 'desc' }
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




// Radiology Report

export const createPathologyReport = async (req, res) => {
    try {

        const itemId = +req.params.itemId

        console.log('is Working', itemId);


        const { staffId, date, result, report } = req.body


        await prisma.pathologyReport.create({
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

export const getPathologyReportDetails = async (req, res) => {
    try {
        const itemId = +req.params.itemId
        const data = await prisma.pathologyReport.findUnique({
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



export const updatePathologyReport = async (req, res) => {
    try {
        const itemId = +req.params.itemId

        const { staffId, date, result, report } = req.body

        await prisma.pathologyReport.update({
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


export const deletePathologyReport = async (req, res) => {
    try {
        const itemId = +req.params.itemId
        await prisma.pathologyReport.delete({ where: { itemId } })
        return res.json({ message: 'Record deleted successfully' })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}