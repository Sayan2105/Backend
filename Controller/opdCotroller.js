import prisma from '../database/config.js'
import { uID } from '../helpers/uidGenerator.js'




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
        const condition = {}

        if (search) {
            !isNaN(search) ? (
                condition.OR = [
                    { patientId: +search }
                ]
            )
                :
                condition.OR = [
                    {
                        id: search //id is string here
                    },
                    {
                        appointment: {
                            doctor: {
                                name: { contains: search }  // cause doctor is not directly reffered
                            }
                        }
                    },
                    {
                        patient: {
                            name: { contains: search }
                        }
                    },
                    {
                        appointment: {
                            appointment_date: search
                        }
                    }
                ]
        }

        // pagination
        const Page = +page || 1
        const Limit = +limit || 10
        const Skip = (Page - 1) * Limit


        const [data, total_count] = await prisma.$transaction([
            prisma.oPD.findMany({
                where: condition,
                include: {
                    appointment: {
                        select: {
                            appointment_date: true,
                            symptom_type: true,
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
                            },
                        }
                    },
                    prescriptions: {
                        select: {
                            id: true
                        }
                    }
                },
                skip: Skip,
                take: Limit,
                orderBy: {
                    createdAt: 'desc'
                }
            }),

            prisma.oPD.count()
        ])


        const total_pages = Math.ceil(total_count / Limit)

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

        const data = await prisma.oPD.findUnique({
            where: { id },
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
                        medicine: {
                            select: {
                                name: true,
                                category: true,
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



// also we can find by date
export const getOPDsBYpatient = async (req, res) => {
    try {
        const patientId = +req.params.id
        const { date } = req.query
        const condition = { patientId }

        if (date) {
            condition.appointment = {
                appointment_date: date
            }
        }


        const data = await prisma.oPD.findMany({
            where: condition,
            include: {
                appointment: {
                    select: {

                        appointment_date: true,
                        symptom_type: true,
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