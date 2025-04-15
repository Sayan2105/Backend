import prisma from '../database/config.js'
import { uID } from '../helpers/uidGenerator.js'
import { getPagination } from '../helpers/pagination.js'
import { roleBasedCondition } from '../utils/roleBasedCondition.js'


export const createIpd = async (req, res) => {
    try {

        const { patientId, date, opdId, casualty, old_patient, reference, doctorId, bedGroupId, bedId, symptom_type, symptom_description, previous_medical_issue, note } = req.body;

        const id = uID('IPDNO')

        console.log(id);


        await prisma.iPD.create({
            data: {
                id,
                patientId,
                date,
                opdId,
                casualty,
                old_patient,
                reference,
                doctorId,
                bedGroupId,
                bedId,
                symptom_type,
                symptom_description,
                previous_medical_issue,
                note
            }
        })

        return res.send({
            message: 'IPD created successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



export const updateIpd = async (req, res) => {
    try {

        const { patientId, date, opdId, casualty, old_patient, reference, doctorId, bedGroupId, bedId, symptom_type, symptom_description, previous_medical_issue, note } = req.body;
        const id = req.params.id

        await prisma.iPD.update({
            where: { id },
            data: {
                patientId,
                date,
                opdId,
                casualty,
                old_patient,
                reference,
                doctorId,
                bedGroupId,
                bedId,
                symptom_type,
                symptom_description,
                previous_medical_issue,
                note
            }
        })

        return res.json({
            message: 'IPD updated successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const deleteIpd = async (req, res) => {
    try {

        const id = req.params.id

        await prisma.iPD.delete({
            where: { id }
        })

        return res.json({
            message: 'IPD deleted successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}





export const getIPDs = async (req, res) => {
    try {

        const { page, limit, search } = req.query

        const condition = roleBasedCondition(req)

        if (search) {
            !isNaN(search) ?
                (condition.OR = [
                    { patientId: parseInt(search) },
                    { doctorId: parseInt(search) },
                ])
                :
                condition.OR = [
                    { id: { contains: search } },
                    { doctor: { name: { contains: search } } },
                    { date: { contains: search } }
                ]
        }


        // Pagination
        const { take, skip } = getPagination(page, limit)


        const [data, total_count] = await prisma.$transaction([
            prisma.iPD.findMany({
                where: condition,
                select: {
                    id: true,
                    date: true,
                    symptom_type: true,
                    patientId: true,
                    doctorId: true,
                    bedGroupId: true,
                    bedId: true,
                    casualty: true,
                    patient: { select: { name: true, phone: true } },
                    doctor: { select: { name: true } },
                    bedGroup: { select: { name: true } },
                    bed: { select: { name: true } }
                },
                skip,
                take,
                orderBy: {
                    id: 'desc'
                }
            }),
            prisma.iPD.count({ where: condition })  // getting count based on search too
        ])

        return res.send({
            data,
            total_pages: Math.ceil(total_count / take) || 0
        });

    } catch (error) {

        return res.status(400).send({
            message: error.message
        })

    } finally {
        prisma.$disconnect()
    }
}



export const getIpdById = async (req, res) => {
    try {

        const id = req.params.id
        const data = await prisma.iPD.findUnique({
            where: { id },
            include: {
                patient: { select: { name: true, phone: true } },
                doctor: { select: { name: true } },
                bedGroup: { select: { name: true } },
                bed: { select: { name: true } }
            }
        })


        return res.json(data)

    } catch (error) {

        return res.status(400).send({
            message: error.message
        })

    } finally {
        prisma.$disconnect()
    }
}