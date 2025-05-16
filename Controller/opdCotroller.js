import prisma from '../database/config.js'
import { uID } from '../helpers/uidGenerator.js'
import { roleBasedCondition } from '../utils/roleBasedCondition.js'
import { getPagination } from '../helpers/pagination.js'


export const createOpd = async (req, res) => {
    try {

        const { appointmentId } = await req.query
        const opdId = uID('OPDN')

        await prisma.oPD.create({
            data: {
                opdId,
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

        const { search, page, limit } = await req.query

        const condition = roleBasedCondition(req) || {} // (if doctor {doctorId && search}) so it will not fetch any other doctor data

        if (search) { // adding more conditions
            !isNaN(search) ? (
                condition.OR = [
                    { patientId: +search }
                ]
            )
                :
                condition.OR = [
                    { id: search },
                    { appointment: { appointment_date: { contains: search } } },
                    { doctor: { name: { contains: search } } },
                    { patient: { name: { contains: search } } }
                ]
        }

        // pagination
        const { skip, take } = getPagination(page, limit)


        const [data, total_count] = await prisma.$transaction([
            prisma.oPD.findMany({
                where: condition,
                include: {
                    appointment: {
                        select: {
                            appointment_date: true,
                            previous_medical_issue: true,
                            reference: true,
                            specialist: {
                                select: {
                                    name: true
                                }
                            }
                        }
                    },
                    patient: {
                        select: {
                            name: true,
                            gender: true,
                            image: true
                        }
                    },

                    doctor: {
                        select: {
                            name: true,
                            gender: true,
                            image: true
                        }
                    },
                    prescriptions: {
                        select: {
                            id: true
                        }
                    }
                },
                skip,
                take,
                orderBy: {
                    createdAt: 'desc'
                }
            }),

            prisma.oPD.count({ where: condition }) // getting count conditionally too
        ])


        const total_pages = Math.ceil(total_count / take)

        return res.json({ data, total_pages })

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

        const id = await req.params.id

        const condition = roleBasedCondition(req)
        condition.id = id

        const data = await prisma.oPD.findUnique({
            where: condition,
            include: {
                appointment: {
                    select: {
                        symptom_description: true,
                        doctor: {
                            select: {
                                id: true,
                                name: true,
                                image: true,
                                gender: true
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
                medications: {
                    include: {
                        category: true,
                        medicine: {
                            select: {
                                name: true,
                                unit: true
                            }
                        }
                    },
                    orderBy: {
                        date: 'asc'
                    }
                },
                Vitals: {
                    include: {
                        vital: {
                            select: { name: true }
                        }
                    },
                    orderBy: {
                        date: 'asc'
                    }
                },
                Operations: {
                    select: {
                        id: true,
                        date: true,
                        ot_technician: true,
                        operationName: {
                            select: { name: true }
                        },
                        operationCategory: {
                            select: { name: true }
                        },
                        createdAt: false,
                        updatedAt: false,
                    },
                    orderBy: {
                        createdAt: 'desc'
                    }
                },
                timelines: {
                    select: {
                        id: true,
                        date: true,
                        title: true,
                        description: true
                    },
                    orderBy: {
                        id: 'desc'
                    }
                },
                charges: {
                    select: {
                        id: true,
                        date: true,
                        standard_charge: true,
                        tpa: true,
                        net_amount: true,
                        chargeNames: {
                            select: {
                                name: true
                            }
                        }
                    },
                    orderBy: {
                        id: 'desc'
                    }
                },
                Payments: {
                    orderBy: {
                        createdAt: 'desc'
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



// getting charge details details to print

export const getPrintBillDetails = async (req, res) => {
    try {

        const opdId = req.params.opdId

        const data = await prisma.oPD.findUnique({
            where: { id: opdId },
            select: {
                id: true,
                patientId: true,
                patient: {
                    select: {
                        name: true,
                        address: true,
                        phone: true,
                        email: true,
                    }
                },
                charges: {
                    select: {
                        chargeCategory: {
                            select: {
                                category: true
                            }
                        },
                        chargeNames: {
                            select: {
                                name: true
                            }
                        },
                        total: true,
                        discount: true,
                        standard_charge: true,
                        tax: true,
                        tpa: true,
                        net_amount: true
                    }
                }
            }
        })

        res.json(data)
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}





export const getTreatmentHistory = async (req, res) => {
    try {
        const { page, limit, date, opdId } = req.query

        const condition = {}


        if (opdId) {

            let user = await prisma.oPD.findUnique({
                where: { id: opdId },
                select: { doctorId: true, patientId: true }
            })

            req.user.role === 'doctor' ?
                (condition.AND = [{ doctorId: user.doctorId }, { patientId: user.patientId }])
                :
                (condition.patientId = user.patientId)
        }



        if (date) condition.appointment = { appointment_date: date }

        // pagination
        const { take, skip } = getPagination(page, limit)

        const [data, total_count] = await prisma.$transaction([
            prisma.oPD.findMany({
                where: condition,
                include: {
                    doctor: {
                        select: {
                            id: true,
                            name: true
                        }
                    },
                    appointment: {
                        select: {
                            appointment_date: true,
                            reference: true,
                            specialist:{
                                select:{
                                    name: true
                                }
                            }
                        }
                    }
                },
                skip,
                take,
                orderBy: {
                    createdAt: 'desc'
                }
            }),

            prisma.oPD.count({ where: condition }) // getting count conditionally too
        ])


        const total_pages = Math.ceil(total_count / take) || 0

        return res.json({ data, total_pages })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}
