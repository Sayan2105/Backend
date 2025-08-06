import prisma from '../../database/config.js';
import { getPagination } from '../../helpers/pagination.js';
import { uID } from '../../helpers/uidGenerator.js';
import { roleBasedCondition } from '../../utils/roleBasedCondition.js';


export const createAppointment = async (req, res) => {
    try {
        const data = req.body;
        const id = uID('APPN')

        const {
            rosterId,
            patientId,
            doctorId,
            specialistId,
            date,
            time,
            ...restData
        } = data


        const isoDATE = new Date(date).toISOString()
        const isoTime = new Date(time).toISOString()


        const isAlreadyBookedSlot = await prisma.appointment.findFirst({
            where: { time: isoTime },
            select: { time: true },
        })

        if (isAlreadyBookedSlot) return res.status(400).json({ message: 'Time slot is already taken' })

        const appointment = await prisma.$transaction(async (tx) => {

            const isAlreadyBooked = await tx.appointment.findFirst({
                where: { patientId: data.patientId, date: isoDATE },
                select: { id: true }
            })

            if (isAlreadyBooked) throw { message: 'Appointment already booked for this date, try another date or login to your account for more info' }

            const appointment = await tx.appointment.create({
                data: {
                    id,
                    date: isoDATE,
                    time: isoTime,
                    ...restData,
                    roster: {
                        connect: { id: rosterId }
                    },
                    doctor: {
                        connect: { id: doctorId }
                    },
                    patient: {
                        connect: { id: patientId }
                    },
                    specialist: {
                        connect: { id: specialistId }
                    }
                },
                select: {
                    id: true,
                    rosterId: true,
                    doctorId: true,
                    patientId: true,
                    fees: true,
                    status: true,
                    discount: true,
                    net_amount: true,
                    payment_mode: true,
                    appointment_priority: true,
                    date: true,
                    time: true,
                    doctor: {
                        select: {
                            name: true,
                            gender: true,
                            image: true,
                        }
                    },
                    patient: {
                        select: {
                            name: true,
                            phone: true,
                            gender: true,
                            address: true,
                            email: true,
                            image: true,
                        }
                    }
                }
            })


            if (data.status && data.status === "Approved") {
                const id = uID('OPDN')
                await tx.oPD.create({
                    data: {
                        id,
                        appointmentId: appointment.id, // appointment
                        patientId: appointment.patientId,
                        doctorId: appointment.doctorId
                    }
                })
            }

            return appointment

        })


        // sendMail({
        //     to: appointment.patient.email,
        //     subject: 'Appointment Status',
        //     html: sendAppointmentEmail({
        //         patient: appointment.patient.name,
        //         doctor: appointment.doctor.name,
        //         date: appointment.appointment_date,
        //         shift: appointment.shift,
        //         type: appointment.appointment_priority,
        //         status: appointment.status
        //     })
        // })


        return res.json({
            data: appointment,
            message: "Appointment created successfully",
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        });
    }
}

export const appointments = async (req, res) => {
    try {

        const { status, search, page, limit } = req.query;

        const condition = roleBasedCondition(req) || {}  // here doctor & patient id will be static (so search always include this)

        if (status) condition.status = status

        if (search) {
            (condition.OR = [
                { id: search },
                { appointment_date: { contains: search } },
                { patient: { name: { contains: search } } },
                { doctor: { name: { contains: search } } },
            ].filter(Boolean))
        }

        // pagination
        const { skip, take } = getPagination(page, limit)

        const [data, total_count] = await prisma.$transaction([
            prisma.appointment.findMany({
                where: condition,
                select: {
                    id: true,
                    rosterId: true,
                    doctorId: true,
                    patientId: true,
                    fees: true,
                    status: true,
                    discount: true,
                    net_amount: true,
                    payment_mode: true,
                    appointment_priority: true,
                    date: true,
                    time: true,
                    doctor: {
                        select: {
                            name: true,
                            gender: true,
                            image: true,
                        }
                    },
                    patient: {
                        select: {
                            name: true,
                            phone: true,
                            gender: true,
                            address: true,
                            email: true,
                            image: true,
                        }
                    }
                },
                skip,
                take,
                orderBy: {
                    createdAt: 'desc'
                }

            }),

            prisma.appointment.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / take) || 0

        return res.send({ data, total_pages });

    } catch (error) {
        return res.status(400).send({
            message: error.message
        });
    }
};

export const appointmentDetails = async (req, res) => {
    try {
        const id = req.params.id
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
                        department: true
                    }
                },
                specialist: {
                    select: { name: true }
                }
            }
        })

        return res.send(data)

    } catch (error) {

        return res.status(400).send({
            message: error.message
        });

    }

}


export const deleteAppointment = async (req, res) => {
    try {

        const id = req.params.id

        const data = await prisma.appointment.delete({
            where: { id },
            select: { id: true }
        })

        return res.send({
            id: data.id,
            message: 'Appointment deleted successfully'
        })

    } catch (error) {

        return res.status(400).send({
            message: error.message
        });

    }
}


export const updateAppointment = async (req, res) => {
    try {
        const id = req.params.id;

        const { rosterId, patientId, doctorId, dateSlotId, timeSlotId, specialistId, date, time, ...restData } = req.body

        const existingAppointment = await prisma.appointment.findUnique({ where: { id } })

        if (!existingAppointment) return res.status(404).send({ message: 'Appointment not found' })

        if (existingAppointment.status === 'Approved') return res.status(400).send({ message: 'Appointment already approved can not be updated' })


        const isoDATE = new Date(date).toISOString()
        const isoTime = new Date(time).toISOString()


        const isAlreadyBookedSlot = await prisma.appointment.findFirst({
            where: { id: { not: id }, time: isoTime },
            select: { time: true },
        })


        if (isAlreadyBookedSlot) return res.status(400).json({ message: 'Time slot is already taken' })

        const updatedAppointment = await prisma.appointment.update({
            where: { id },
            data: {
                date: isoDATE,
                time: isoTime,
                ...restData,
                roster: { connect: { id: rosterId } },
                doctor: { connect: { id: doctorId } },
                patient: { connect: { id: patientId } },
                specialist: { connect: { id: specialistId } }
            },
            select: { id: true }
        });

        return res.json({
            id: updatedAppointment.id,
            message: 'Appointment updated successfully'
        });

    } catch (error) {
        console.error(error);
        return res.status(400).send({
            message: error.message
        });
    }
};


export const updateAppointmentStatus = async (req, res) => {

    try {

        const id = req.params.id;

        const { status } = req.body

        const updatedAppointment = await prisma.$transaction(async (tx) => {

            const appointment = await tx.appointment.update({
                where: { id },
                data: {
                    status
                },
                select: { id: true, patientId: true, doctorId: true }
            });

            if (status && status === "Approved") {
                const opdId = uID('OPDN');
                await tx.oPD.create({
                    data: {
                        id: opdId,
                        appointmentId: appointment.id,
                        patientId: appointment.patientId,
                        doctorId: appointment.doctorId
                    }
                });
            }
        })


        // ✅ Now send mail AFTER transaction
        // sendMail({
        //     to: appointment.patient.email,
        //     subject: 'Appointment Status',
        //     html: sendAppointmentEmail({
        //         patient: appointment.patient.name,
        //         doctor: appointment.doctor.name,
        //         date: appointment.appointment_date,
        //         shift: appointment.shift,
        //         type: appointment.appointment_priority,
        //         status: appointment.status
        //     })
        // });

        res.json({
            message: `Appointment ${status} successfully`
        })

    } catch (error) {
        console.log("Error in updateAppointmentStatus", error);
        res.status(400).json({ message: error.message });
    }
}