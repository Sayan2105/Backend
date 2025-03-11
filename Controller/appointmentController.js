import prisma from '../database/config.js'
import { uID } from '../helpers/uidGenerator.js'



export const createAppointment = async (req, res) => {

    try {

        const { doctorId, patientId, fees, shift, appointment_date, appointment_priority, symptom_type, symptom_description, payment_mode, status, discount, alternative_address, reference, previous_medical_issue, message
            , net_amount } = req.body;

        const id = uID('APPN')

        const data = await prisma.appointment.create({
            data: {
                id,
                doctorId,
                patientId,
                fees,
                shift,
                appointment_date,
                appointment_priority,
                symptom_type,
                symptom_description,
                payment_mode,
                status, discount,
                alternative_address,
                reference,
                previous_medical_issue,
                message,
                net_amount
            }
        })


        if (status && status === "Approved") {
            const id = uID('OPDN')
            await prisma.oPD.create({
                data: {
                    id,
                    appointmentId: data.id, // appointment
                    patientId: data.patientId
                }
            })
        }


        return res.send({
            message: "Appointment created successfully",
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        });
    } finally {
        prisma.$disconnect()
    }
}



// appointmets list

export const appointments = async (req, res) => {
    try {

        const { status, search, page, limit } = req.query;
        const condition = {};

        if (status) {
            condition.status = status
        }


        if (search) {
            !isNaN(search) ? (condition.OR = [
                {
                    patientId: +search,
                },
                {
                    doctorId: +search,
                }
            ])
                :
                (condition.OR = [
                    {
                        patient: { name: { contains: search } }
                    },
                    {
                        doctor: { name: { contains: search } }
                    }
                ])
        }

        // pagination
        const LIMIT = +limit || 10
        const Page = +page || 1
        const Skip = (Page - 1) * LIMIT

        const [data, total_count] = await prisma.$transaction([
            prisma.appointment.findMany({
                where: condition,
                include: {
                    doctor: {
                        select: {
                            name: true
                        }
                    },
                    patient: {
                        select: {
                            name: true,
                            phone: true,
                            gender: true
                        }
                    }
                },
                skip: Skip,
                take: LIMIT,
                orderBy: {
                    createdAt: 'desc'
                }

            }),

            prisma.appointment.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / LIMIT)

        return res.send({ data, total_pages });

    } catch (error) {
        return res.status(400).send({
            message: error.message
        });
    } finally {
        prisma.$disconnect()
    }
};




export const appointmentDetails = async (req, res) => {

    try {

        const id = req.params.id // id is string here

        const data = await prisma.appointment.findUnique({
            where: { id },
            include: {
                patient: {
                    select: {
                        name: true,
                        phone: true,
                        email: true,
                        gender: true,
                        age: true,
                        blood_group: true,
                        address: true,
                    }
                },
                doctor: {
                    select: {
                        name: true,
                        gender: true,
                        phone: true,
                        department: true,
                        specialist: true
                    }
                }
            }
        })

        return res.send(data)

    } catch (error) {

        return res.status(400).send({
            message: error.message
        });

    } finally {
        prisma.$disconnect()
    }

}


export const deleteAppointment = async (req, res) => {
    try {

        const id = req.params.id

        console.log({ id });


        await prisma.appointment.delete({
            where: { id }
        })

        return res.send({
            message: 'Appointment deleted successfully'
        })

    } catch (error) {

        return res.status(400).send({
            message: error.message
        });

    } finally {
        prisma.$disconnect()
    }
}



export const updateStatus = async (req, res) => {

    try {
        const id = await req.params.id
        const { status } = await req.body

        const data = await prisma.appointment.update({
            where: { id },
            data: { status }
        })


        if (status && status === "Approved") {
            const id = uID('OPDN')
            await prisma.oPD.create({
                data: {
                    id,
                    appointmentId: data.id, // appointment
                    patientId: data.patientId
                }
            })
        }


        return res.send({
            message: 'Status updated successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        });
    } finally {
        prisma.$disconnect()
    }
}




// routes for patients

export const getPatientAppointments = async (req, res) => {
    try {
        const patientId = +req.params.patientId
        const condition = { patientId }

        const { page, limit, search } = req.query

        if (search) condition.OR = [
            { id: search },
            { status: { contains: search } },
            { shift: { contains: search } },
            { appointment_date: { contains: search } },
            { doctor: { name: { contains: search } } }
        ]


        // pagination
        const LIMIT = +limit || 10
        const Page = +page || 1
        const Skip = (Page - 1) * LIMIT

        const [data, total_count] = await prisma.$transaction([
            prisma.appointment.findMany({
                where: condition,
                include: {
                    doctor: {
                        select: {
                            name: true
                        }
                    },
                    patient: {
                        select: {
                            name: true,
                            phone: true,
                            gender: true
                        }
                    }
                },
                skip: Skip,
                take: LIMIT,
                orderBy: {
                    createdAt: 'desc'
                }

            }),

            prisma.appointment.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / LIMIT)

        return res.send({ data, total_pages });

    } catch (error) {
        return res.status(400).send({
            message: error.message
        });
    } finally {
        prisma.$disconnect()
    }
}






// route for doctor section

export const getDoctorAppointments = async (req, res) => {
    try {
        const doctorId = +req.params.doctorId
        const condition = { doctorId }

        const { page, limit, search } = req.query

        if (search) condition.OR = [
            { id: search },
            { status: { contains: search } },
            { shift: { contains: search } },
            { appointment_date: { contains: search } },
            { patient: { name: { contains: search } } }
        ]


        // pagination
        const LIMIT = +limit || 10
        const Page = +page || 1
        const Skip = (Page - 1) * LIMIT

        const [data, total_count] = await prisma.$transaction([
            prisma.appointment.findMany({
                where: condition,
                include: {
                    doctor: {
                        select: {
                            name: true
                        }
                    },
                    patient: {
                        select: {
                            name: true,
                            phone: true,
                            gender: true
                        }
                    }
                },
                skip: Skip,
                take: LIMIT,
                orderBy: {
                    createdAt: 'desc'
                }

            }),

            prisma.appointment.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / LIMIT)

        return res.send({ data, total_pages });

    } catch (error) {
        return res.status(400).send({
            message: error.message
        });
    } finally {
        prisma.$disconnect()
    }
}