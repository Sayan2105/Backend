import prisma from '../database/config.js'
import { uID } from '../helpers/uidGenerator.js'




export const createOperation = async (req, res) => {

    try {

        const { patientId, caseId } = await req.params

        const { name, category, doctorId, date, assistant_1, assistant_2, anesthetist, anesthesia_type, ot_technician, ot_assistant, note, result } = await req.body

        const id = uID('OPRN')  // prefixing

        await prisma.operation.create({
            data: {
                id,
                patientId: Number(patientId),
                caseId: Number(caseId),
                name,
                category,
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

        const { search, doctorId, patientId, caseId } = await req.query

        const condition = {}


        if (search) {
            condition.OR = [
                { id: search },   // here id is also string
                {
                    patient: {
                        name: { contains: search }
                    }
                }
            ]
        }


        if (doctorId) condition.doctorId = +doctorId

        if (patientId) condition.patientId = +patientId

        if (caseId) condition.caseId = +caseId


        const data = await prisma.operation.findMany({
            where: condition,
            select: {
                id: true,
                caseId: true,
                name: true,
                category: true,
                date: true,
                ot_technician: true
            },
            orderBy: {
                createdAt: 'desc'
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
                patient: {
                    select: {
                        name: true,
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

        const id = await req.params.id

        const { name, category, doctorId, date, assistant_1, assistant_2, anesthetist, anesthesia_type, ot_technician, ot_assistant, note, result } = await req.body

        await prisma.operation.update({
            where: { id },
            data: {
                id,
                name,
                category,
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