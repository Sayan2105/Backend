import { skip } from "@prisma/client/runtime/library";
import prisma from "../database/config.js";
import { uID } from '../helpers/uidGenerator.js'
import { getPagination } from '../helpers/pagination.js'

export const createMedicinePurcahse = async (req, res) => {
    try {

        const { categoryId, medicineId, supplier_name, batch_no, purchase_date, expiry_date, MRP, sale_price, packing_quantity, quantity, purchase_price, tax, discount, amount, total_amount, payment_mode, note,
        } = await req.body

        const id = uID('PCHNO')

        await prisma.$transaction([

            prisma.purchaseMedicine.create({
                data: {
                    id,
                    medicineId: Number(medicineId),
                    categoryId: Number(categoryId),
                    supplier_name,
                    batch_no,
                    purchase_date,
                    expiry_date,
                    MRP,
                    sale_price,
                    packing_quantity,
                    quantity,
                    purchase_price,
                    tax,
                    discount,
                    amount,
                    total_amount,
                    payment_mode,
                    note,
                    MedicineInventory: {
                        create: {
                            medicineId: Number(medicineId),
                            expiryDate: new Date(expiry_date),
                            quantity,
                        }
                    }
                }
            })
        ])

        return res.send({ message: "Purchase Successfull" })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



export const updateMedicinePurcahse = async (req, res) => {
    try {

        const id = req.params.id

        const { categoryId, medicineId, supplier_name, batch_no, purchase_date, expiry_date, MRP, sale_price, packing_quantity, quantity, purchase_price, tax, discount, amount, total_amount, payment_mode, note,
        } = await req.body

        await prisma.$transaction([

            prisma.purchaseMedicine.put({
                where: { id },
                data: {
                    medicineId: Number(medicineId),
                    categoryId: Number(categoryId),
                    supplier_name,
                    batch_no,
                    purchase_date,
                    expiry_date,
                    MRP,
                    sale_price,
                    packing_quantity,
                    quantity,
                    purchase_price,
                    tax,
                    discount,
                    amount,
                    total_amount,
                    payment_mode,
                    note
                }
            })
        ])


        return res.send({ message: "Purchase Successfull" })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



export const getMedicinePurchases = async (req, res) => {
    try {

        const { page, limit, search } = req.query
        const condition = {}

        if (search) condition.OR = [
            { id: search },
            { purchase_date: { contains: search } },
            { expiry_date: { contains: search } },
            { supplier_name: { contains: search } },
            { medicine: { name: { contains: search } } },
        ]

        const { skip, take } = getPagination(page, limit)

        const [data, total_count] = await prisma.$transaction([
            prisma.purchaseMedicine.findMany({
                where: condition,
                select: {
                    id: true,
                    purchase_date: true,
                    expiry_date: true,
                    amount: true,
                    tax: true,
                    purchase_price:true,
                    quantity: true,
                    supplier_name: true,
                    discount: true,
                    total_amount: true,
                    medicine: {
                        select: {
                            name: true,
                            group: true
                        }
                    }
                },
                skip,
                take,
                orderBy: {
                    createdAt: 'desc'
                }
            }),

            prisma.purchaseMedicine.count({ where: condition })


        ])

        const total_pages = Math.ceil(total_count / take)

        return res.send({ data, total_pages })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



export const getMedicinePurchaseDetails = async (req, res) => {
    try {

        const id = await req.params.id

        const data = await prisma.purchaseMedicine.findFirst({
            where: { id },
            include: {
                category: {
                    select: {
                        name: true
                    }
                },
                medicine: {
                    select: {
                        name: true,
                        group: true
                    }
                }
            }
        })

        return res.send(data)

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const deleteMedicinePurchase = async (req, res) => {
    try {

        // purchase id
        const id = req.params.id
        const purcahse = await prisma.purchaseMedicine.findUnique({
            where: { id },
            select: {
                medicineId: true,
                quantity: true
            }
        })

        await prisma.$transaction([
            prisma.medicineInventory.update({
                where: {
                    purchaseId: id,
                    medicineId: purcahse.medicineId,
                },
                data: {
                    quantity: {
                        decrement: purcahse.quantity
                    }
                }
            }),

            // should be after medicineInventary otherwaise purchaseId will be deleted before in inventry
            prisma.purchaseMedicine.delete({ where: { id } })
        ])



        return res.send({
            message: 'Purchase deleted successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}