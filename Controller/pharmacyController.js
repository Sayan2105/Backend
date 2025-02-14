import prisma from '../database/config.js'

export const createMedicine = async (req, res) => {
    try {

        const { name, categoryId, companyId, composition, groupId, unitId, min_level, reorder_level, quantity, vat, rack_no, note } = await req.body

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
                quantity,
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





export const getMedicines = async (req, res) => {
    try {

        const { search } = await req.query
        const condition = {}

        if (search) {
            condition.OR = [
                { name: { contains: search } },
                { category: { contains: search } },
                { company: { contains: search } },
            ]
        }

        const data = await prisma.medicine.findMany({
            where: condition,
            select: {
                id: true,
                name: true,
                company: true,
                composition: true,
                category: true,
                group: true,
                quantity: true,
            },
            orderBy: {
                id: 'desc'
            }
        })

        return res.send(data)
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
        const { name, category, company, composition, group, unit, min_level, reorder_level, vat, rack_no, note } = await req.body


        await prisma.medicine.update({
            where: { id },
            data: {
                name,
                category,
                company,
                composition,
                group,
                unit,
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
        const data = await await prisma.medicine.findUnique({
            where: { id },
            include: {
                category: true,
                company: true,
                unit: true,
                group: true
            }
        })
        return res.send(data)
    } catch (error) {
        return res.status(400).send(
            { message: error.message }
        )
    } finally {
        prisma.$disconnect()
    }
}



