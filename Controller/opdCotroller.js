import prisma from '../database/config.js'
import caseIdGenrator from '../helpers/passwordGenrator.js'

export const createOpd = async (req, res) => {
    try {

        const { appointmentId } = await req.query
        const caseId = caseIdGenrator(4)

        await prisma.oPD.create({
            data: {
                caseId,
                appointmentId
            }
        })

        return res.send({
            message: 'Appointment Successfull'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



export const getOPDs = async (req, res) => {
    try {

        const data = await prisma.oPD.findMany({
            include: {
                appointment: {
                    select: {

                        appointment_date: true,
                        symptom_description: true,
                        previous_medical_issue: true,
                        reference: true,

                        patient: {
                            select: {
                                id: true,
                                name: true
                            }
                        },

                        doctor: {
                            select: {
                                id: true,
                                name: true,

                            }
                        }
                    }
                }
            },
            orderBy: {
                id: 'desc'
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



// this handler is for getting opd Details

export const getOPDdetails = async (req, res) => {
    try {

        const caseId = await +req.params.caseId

        const data = await prisma.oPD.findUnique({
            where: {
                caseId
            },
            include: {
                appointment: {
                    select: {
                        symptom_description: true,
                        doctor: {
                            select: {
                                id: true,
                                name: true,
                                image : true,
                                gender :true
                            }
                        },
                        patient: {
                            select: {
                                id: true,
                                name: true,
                                gender: true,
                                guardian_name: true,
                                aadhar: true,
                                address: true,
                                phone: true,
                                blood_group: true,
                                age: true,
                                image: true,
                                alergies: true
                            }
                        }
                    }
                },
                medication: true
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