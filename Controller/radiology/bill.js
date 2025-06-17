import prisma from '../../database/config.js'
import { getPagination } from '../../helpers/pagination.js'
import { uID } from '../../helpers/uidGenerator.js'
import { roleBasedCondition } from '../../utils/roleBasedCondition.js'



export const createRadiologyBill = async (req, res) => {
    try {

        const { doctor, moduleId, patientId, date, previousReportValue, additionalTax, discount, net_amount, payment_mode, note, tests } = req.body

        const id = uID('RBNO')

        await prisma.radiologyBill.create({
            data: {
                id,
                moduleId,
                doctor,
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
        const { tests, ...rest } = req.body

        const currentItems = await prisma.radiologyBillItem.findMany({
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
            await tx.radiologyBill.update({
                where: { id },
                data: rest
            })

            if (itemsToDelete.length > 0) {
                await tx.radiologyBillItem.deleteMany({
                    where: { billId: id, testNameId: { in: itemsToDelete.map(item => item.testNameId) } }
                })
            }

            if (newItems.length > 0) {
                await tx.radiologyBillItem.createMany({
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



export const getRadiologyBills = async (req, res) => {
    try {

        const { page, limit, search } = req.query

        const condition = roleBasedCondition(req, true)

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
            prisma.radiologyBill.findMany({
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
                    select: { name: true, age: true, gender: true, blood_group: true, address: true, email: true, phone: true }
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
                        RadioSampleCollection: {
                            include: {
                                staff: { select: { name: true } },
                            }
                        },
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


export const getRadiologyBillItems = async (req, res) => {
    try {
        const { moduleId } = req.params
        const { search } = req.query
        const condition = { moduleId }


        if (search) condition.OR = [
            { RadiologyBillItems: { some: { testName: { name: { contains: search } } } } },
            { RadiologyBillItems: { some: { reportDate: { contains: search } } } },
        ]

        const data = await prisma.radiologyBill.findMany({
            where: condition,
            select: {
                RadiologyBillItems: {
                    select: {
                        id: true,
                        reportDays: true,
                        reportDate: true,
                        testName: { select: { name: true } },
                        RadioSampleCollection: {
                            select: { id: true }
                        },
                        RadiologyReport: {
                            select: {
                                id: true
                            }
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
