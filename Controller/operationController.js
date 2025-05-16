import prisma from '../database/config.js'
import { uID } from '../helpers/uidGenerator.js'
import { getPagination } from '../helpers/pagination.js'



export const createOperation = async (req, res) => {

    try {

        const { ipdId, opdId } = await req.query

        const { oprNameId, categoryId, doctorId, date, assistant_1, assistant_2, anesthetist, anesthesia_type, ot_technician, ot_assistant, note, result } = await req.body

        const id = uID('OPRN')  // prefixing


        await prisma.operation.create({
            data: {
                id,
                opdId,
                ipdId,
                oprNameId,
                categoryId,
                doctorId,
                date,
                assistant_1,
                assistant_2,
                anesthetist,
                anesthesia_type,
                ot_technician,
                ot_assistant,
                note,
                result
            }
        })

        return res.send({
            message: 'Operation created successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getOperationsList = async (req, res) => {
    try {

        const { search, opdId, ipdId, page, limit } = await req.query

        const condition = { opdId, ipdId }

        if (search) {
            condition.OR = [
                { id: search },   // here id is also string
                { operationName: { name: { contains: search } } },
                { doctor: { name: { contains: search } } }
            ]
        }

        // pagination
        const { skip, take } = getPagination(page, limit)


        const [data, total_count] = await prisma.$transaction([
            prisma.operation.findMany({
                where: condition,
                select: {
                    id: true,
                    opdId: true,
                    ipdId: true,
                    date: true,
                    ot_technician: true,
                    operationName: {
                        select: {
                            name: true
                        }
                    },
                    operationCategory: {
                        select: {
                            name: true
                        }
                    }
                },
                skip,
                take,
                orderBy: {
                    createdAt: 'desc'
                }
            }),
            prisma.operation.count({ where: condition })  // have to only count respective opd operation
        ])

        const total_pages = Math.ceil(total_count / take) || 0

        return res.send({ data, total_pages })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}




export const deleteOperation = async (req, res) => {
    try {

        const id = await req.params.id

        await prisma.operation.delete({
            where: { id }
        })

        return res.send({
            message: 'Record deleted successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getOperationDetails = async (req, res) => {
    try {
        const id = await req.params.id

        const data = await prisma.operation.findFirst({
            where: { id },
            include: {
                createdAt: false,
                updatedAt: false,
                operationName: {
                    select: {
                        name: true
                    }
                },
                operationCategory: {
                    select: {
                        name: true
                    }
                },
                doctor: {
                    select: {
                        name: true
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
        await prisma.$disconnect()
    }
}




export const updateOperation = async (req, res) => {
    try {

        const id = await req.params.id  // in this id is string

        const { oprNameId, categoryId, doctorId, date, assistant_1, assistant_2, anesthetist, anesthesia_type, ot_technician, ot_assistant, note, result } = await req.body

        await prisma.operation.update({
            where: { id },
            data: {
                id,
                oprNameId: Number(oprNameId), // separete model
                categoryId: Number(categoryId),
                doctorId: Number(doctorId),
                date,
                assistant_1,
                assistant_2,
                anesthetist,
                anesthesia_type,
                ot_technician,
                ot_assistant,
                note,
                result
            }
        })

        return res.send({
            message: 'Operation updated successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}