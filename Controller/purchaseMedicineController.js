import prisma from "../database/config.js";

export const createPurcahse = async (req, res) => {
    try {

        const { category, medicineId, supplier_name, batch_no, purchase_date, expiry_date, MRP, sale_price, packing_quantity, quantity, purchase_price, tax, discount, amount, total_amount, payment_mode, note,
        } = await req.body


        await prisma.$transaction([

            prisma.purchaseMedicine.create({
                data: {
                    medicineId: Number(medicineId),
                    category,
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
            }),

            prisma.medicine.update({
                where: {
                    id: Number(medicineId)
                },
                data: {
                    quantity: {
                        increment: quantity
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



export const getPurchseList = async (req, res) => {
    try {

        const data = await prisma.purchaseMedicine.findMany({
            select: {
                id: true,
                purchase_date: true,
                amount: true,
                tax: true,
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



export const getPurchaseDetails = async (req, res) => {
    try {

        const id = await +req.params.id

        const data = await prisma.purchaseMedicine.findFirst({
            where: { id },
            include: {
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

