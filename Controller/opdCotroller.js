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
                            appointment_date: { contains: search }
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

            prisma.oPD.count({ where: condition }) // getting count conditionally too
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
            include: {
                appointment: {
                    select: {
                        appointment_date: true,
                        appointment_priority: true,
                        shift: true,
                        patient: {
                            select: {
                                name: true,
                                age: true,
                                blood_group: true
                            }
                        },
                        doctor: {
                            select: {
                                name: true,
                                department: true,
                                specialist: true
                            }
                        }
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
                                name: true,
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













//  routes for patient

export const getPatientOpds = async (req, res) => {
    try {

        const patientId = +req.params.patientId
        const { search, page, limit } = await req.query
        const condition = { patientId } // statics

        if (search) {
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
                    appointment: {
                        appointment_date: { contains: search }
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

                            doctor: {
                                select: {
                                    id: true,
                                    name: true,
                                    specialist: true
                                }
                            },
                        }
                    }
                },
                skip: Skip,
                take: Limit,
                orderBy: {
                    createdAt: 'desc'
                }
            }),

            prisma.oPD.count({ where: condition }) // getting count conditionally too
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




// route for doctor section

export const getDoctorOpds = async (req, res) => {
    try {
        const doctorId = +req.params.doctorId
        const { search, page, limit } = await req.query
        const condition = { appointment: { doctorId } } // statics

        if (search) {
            condition.OR = [
                {
                    id: search //id is string here
                },
                {
                    appointment: {
                        patient: {
                            name: { contains: search }  // cause doctor is not directly reffered
                        }
                    }
                },
                {
                    appointment: {
                        appointment_date: { contains: search }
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
                                    name: true,
                                    gender: true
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

            prisma.oPD.count({ where: condition }) // getting count conditionally too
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