import prisma from '../database/config.js'
import { getPagination } from '../helpers/pagination.js'


export const createMedicine = async (req, res) => {
    try {

        const { name, categoryId, companyId, composition, groupId, unitId, min_level, reorder_level, vat, rack_no, note } = await req.body

        await prisma.medicine.create({
            data: {
                name,
                categoryId: +categoryId,
                companyId: +companyId,
                composition,
                groupId: +groupId,
                unitId: +unitId,
                min_level,
                reorder_level,
                vat,
                rack_no,
                note
            }
        })

        return res.send({
            message: 'Medicine added successfully',
        })

    } catch (error) {
        return res.status(400).send(
            {
                message: error.message
            }
        )
    } finally {
        prisma.$disconnect()
    }
}





export const getMedicinesBYcategory = async (req, res) => {
    try {
        const categoryId = +req.params.categoryId
        const data = await prisma.medicine.findMany({
            where: { categoryId },
            select: {
                id: true,
                name: true,
                MedicineInventories: {
                    select: {
                        quantity: true
                    }
                }
            }
        })

        const mappedMedicines = data.map((elem) => {
            const quantity = elem.MedicineInventories.reduce((sum, inventory) => sum + (inventory.quantity || 0), 0)
            return { ...elem, quantity }
        })

        res.json(mappedMedicines)
    } catch (error) {
        return res.status(400).send(
            {
                message: error.message
            }
        )
    } finally {
        prisma.$disconnect()
    }
}





export const getMedicines = async (req, res) => {
    try {

        const { search, page, limit } = await req.query
        const condition = {}

        if (search) {
            !isNaN(search) ?
                (condition.categoryId = +search)
                :
                condition.OR = [
                    { name: { contains: search } },
                    { category: { name: { contains: search } } },
                    { company: { name: { contains: search } } },
                ]
        }


        // pagination
        const { skip, take } = getPagination(page, limit)


        const [data, total_count] = await prisma.$transaction([
            prisma.medicine.findMany({
                where: condition,
                select: {
                    id: true,
                    name: true,
                    company: true,
                    composition: true,
                    category: true,
                    group: true,
                    MedicineInventories: {
                        select: {
                            quantity: true
                        }
                    }
                },
                skip,
                take,
                orderBy: {
                    id: 'desc'
                }
            }),

            prisma.medicine.count({ where: condition })
        ])


        const total_pages = Math.ceil(total_count / take)

        // calculating total qty and maping
        const mappedList = data.map((elem) => {
            const quantity = elem.MedicineInventories.reduce((sum, inventory) => sum + (inventory.quantity || 0), 0)
            return { ...elem, quantity } // ...elem (rest of data)
        })


        return res.json({ data: mappedList, total_pages })
    } catch (error) {
        return res.status(400).send(
            {
                message: error.message
            }
        )
    } finally {
        prisma.$disconnect()
    }
}




export const deleteMedicine = async (req, res) => {
    try {

        const id = +req.params.id

        await prisma.medicine.delete({
            where: { id }
        })

        return res.send({
            message: "Medicine deleted"
        })

    } catch (error) {
        return res.status(400).send(
            { message: error.message }
        )
    } finally {
        prisma.$disconnect()
    }
}



export const updateMedicine = async (req, res) => {
    try {
        const id = +req.params.id
        const { name, categoryId, companyId, composition, groupId, unitId, min_level, reorder_level, vat, rack_no, note } = await req.body

        await prisma.medicine.update({
            where: { id },
            data: {
                name,
                categoryId: +categoryId,
                companyId: +companyId,
                composition,
                groupId: +groupId,
                unitId: +unitId,
                min_level,
                reorder_level,
                vat,
                rack_no,
                note
            }
        })

        return res.send({
            message: "Medicine updated"
        })

    } catch (error) {
        return res.status(400).send(
            { message: error.message }
        )
    } finally {
        prisma.$disconnect()
    }
}




export const getMedicineDetails = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.medicine.findUnique({
            where: { id },
            include: {
                category: true,
                company: true,
                unit: true,
                group: true,
                MedicineInventories: {
                    select: {
                        quantity: true,
                    }
                }
            }
        })

        const quantity = data.MedicineInventories.reduce((sum, medicine) => sum + (medicine.quantity || 0), 0)

        const response = { ...data, quantity }

        return res.send(response)

    } catch (error) {
        return res.status(400).send(
            { message: error.message }
        )
    } finally {
        prisma.$disconnect()
    }
}



export const getMedicineBatches = async (req, res) => {
    try {
        const medicineId = +req.params.medicineId
        const data = await prisma.medicineInventory.findMany({
            where: {
                medicineId,
                quantity: { gt: 0 },
                expiryDate: { gt: new Date() }
            },
            include: {
                quantity: false,
                expiryDate: false,
                medicineId: false,
                purchaseMedicine: {
                    select: {
                        batch_no: true
                    }
                }
            }
        })

        res.json(data)

    } catch (error) {
        return res.status(400).send(
            { message: error.message }
        )
    } finally {
        prisma.$disconnect()
    }
}



export const getMedicineBatchDetails = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.medicineInventory.findUnique({
            where: { id },
            include: {
                purchaseMedicine: {
                    select: {
                        tax: true,
                        expiry_date: true,
                        sale_price: true
                    }
                }
            }
        })

        res.json(data)
    } catch (error) {
        return res.status(400).send(
            { message: error.message }
        )
    } finally {
        prisma.$disconnect()
    }
}