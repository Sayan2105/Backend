import prisma from '../database/config.js'
import { getPagination } from '../helpers/pagination.js'
import { uID } from '../helpers/uidGenerator.js'
import { roleBasedCondition } from '../utils/roleBasedCondition.js'



export const createPharmacyBill = async (req, res) => {
    try {

        const { opdId, patientId, doctor, note, discount, date, net_amount, items } = req.body

        const id = uID('PHRMB')

        await prisma.$transaction(async (tx) => {
            await tx.pharmacyBill.create({
                data: {
                    id,
                    date,
                    opdId,
                    patientId,
                    doctor,
                    note,
                    discount,
                    net_amount,
                    items: {
                        create: items
                    }
                }
            })

            //performing update in stocks
            for (const item of items) {
                const inventory = await tx.medicineInventory.findUnique({
                    where: { id: item.batchId }
                });

                // verifying stocks
                if (!inventory) throw { message: `Batch ${item.batchId} not found`, status: 404 }
                if (inventory.quantity < item.quantity) {
                    throw { message: `Insufficient stock. Available Qty: ${inventory.quantity}`, status: 409 }
                }
                // updating stocks
                await Promise.all([
                    tx.medicineInventory.update({
                        where: { id: item.batchId },
                        data: { quantity: { decrement: item.quantity } }
                    })
                ])
            }
        })

        res.json({ message: 'Bill created successfully' })

    } catch (error) {
        const statusCode = error.status || 500
        res.status(statusCode).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}




export const updatePharmacyBill = () => { }




export const getPharmacyBills = async (req, res) => {
    try {
        const { search, page, limit } = req.query

        const condition = roleBasedCondition(req, true)

        if (search) condition.OR = [
            { id: { contains: search } },
            { date: { contains: search } },
            {
                patient: { name: { contains: search } }
            }
        ]

        // pagination
        const { skip, take } = getPagination(page, limit)


        const [data, total_count] = await prisma.$transaction([
            prisma.pharmacyBill.findMany({
                where: condition,
                include: {
                    createdAt: false,
                    note: false,
                    patient: {
                        select: {
                            name: true,
                            gender: true,
                            image: true
                        }
                    }
                },
                skip,
                take,
                orderBy: {
                    createdAt: 'desc'
                }
            }),

            prisma.pharmacyBill.count({ where: condition })
        ])


        const total_pages = Math.ceil(total_count / take)

        res.json({ data, total_pages })


    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}






export const getPharmacyBillDetails = async (req, res) => {
    try {
        const id = req.params.id

        const data = await prisma.pharmacyBill.findUnique({
            where: { id },
            include: {
                patient: {
                    select: {
                        name: true,
                        address: true,
                        phone: true,
                        email: true,
                    }
                },
                items: {
                    select: {
                        quantity: true,
                        tax: true,
                        salePrice: true,
                        amount: true,
                        batch: {
                            select: {
                                purchaseMedicine: {
                                    select: {
                                        batch_no: true
                                    }
                                }
                            }
                        },
                        category: {
                            select: { name: true }
                        },
                        medicine: {
                            select: { name: true, unit: { select: { name: true } } }
                        },
                    }
                }
            }
        })

        res.json(data)
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}



export const deletePharmacyBill = async (req, res) => {
    try {
        const id = req.params.id

        await prisma.$transaction(async (tx) => {

            //getting current qty
            const bill = await tx.pharmacyBill.findUnique({
                where: { id },
                select: {
                    items: {
                        select: { batchId: true, quantity: true }
                    }
                }
            })

            if (!bill) throw { message: 'Bill not found', status: 404 }

            // Rollback quantity
            await Promise.all(
                bill?.items.map((item) => ( // returning promise is important
                    tx.medicineInventory.update({
                        where: { id: item.batchId }, // here batchId is Inventory ID
                        data: {
                            quantity: { increment: item.quantity }
                        }
                    })
                ))
            )

            // deleting bill
            await tx.pharmacyBill.delete({
                where: { id }
            })

        })

        res.json({ message: "Bill deleted successfully" })

    } catch (error) {
        const Status = error.status || 400
        res.status(Status).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}





// for patient section

export const getPatientPharmacyBill = async (req, res) => {
    try {
        const patientId = await +req.params.patientId
        const { search, page, limit } = req.query
        const condition = { patientId }

        if (search) condition.OR = [
            { id: { contains: search } },
            { date: { contains: search } },
        ]


        // pagination
        const Page = +page || 1
        const Limit = +limit || 10
        const Skip = (Page - 1) * Limit


        const [data, total_count] = await prisma.$transaction([
            prisma.pharmacyBill.findMany({
                where: condition,
                include: {
                    createdAt: false,
                    note: false,
                    patient: {
                        select: {
                            name: true
                        }
                    }
                },
                skip: Skip,
                take: Limit,
                orderBy: {
                    createdAt: 'desc'
                }
            }),

            prisma.pharmacyBill.count({ where: condition })
        ])


        const total_pages = Math.ceil(total_count / Limit)

        res.json({ data, total_pages })


    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}