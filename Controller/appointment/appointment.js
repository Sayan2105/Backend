import prisma from '../../database/config.js';
import { getPagination } from '../../helpers/pagination.js';
import { uID } from '../../helpers/uidGenerator.js';
import { roleBasedCondition } from '../../utils/roleBasedCondition.js';
import {genPdf} from "../../lib/puppeteer.js"
import { AppointmentInvoice } from '../../template/invoices/AppointmentInvoice.js'

export const createAppointment = async (req, res) => {

    try {

        const data = req.body;

        const id = uID('APPN')

        const appointment = await prisma.$transaction(async (tx) => {

            const isAlreadyBooked = await tx.appointment.findFirst({
                where: { AND: [{ patientId: data.patientId }, { appointment_date: data.appointment_date }] },
                select: { id: true }
            })

            if (isAlreadyBooked) throw { message: 'Appointment already booked for this date, please visit your account to see your booked appointment' }

            const appointment = await tx.appointment.create({
                data: {
                    id,
                    ...data
                },
                select: {
                    id: true,
                    doctorId: true,
                    patientId: true,
                    fees: true,
                    shift: true,
                    appointment_date: true,
                    status: true,
                    discount: true,
                    net_amount: true,
                    payment_mode: true,
                    appointment_priority: true,
                    doctor: {
                        select: {
                            name: true,
                            gender: true,
                            image: true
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
                    },
                    specialist: {
                        select: { name: true }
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
            appointment,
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
                    doctorId: true,
                    patientId: true,
                    fees: true,
                    shift: true,
                    appointment_date: true,
                    status: true,
                    discount: true,
                    net_amount: true,
                    payment_mode: true,
                    appointment_priority: true,
                    doctor: {
                        select: {
                            name: true,
                            gender: true,
                            image: true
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
        const data = req.body;

        const appointment = await prisma.$transaction(async (tx) => {
            const updatedAppointment = await tx.appointment.update({
                where: { id },
                data,
                select: {
                    id: true,
                    doctorId: true,
                    patientId: true,
                    fees: true,
                    shift: true,
                    appointment_date: true,
                    status: true,
                    discount: true,
                    net_amount: true,
                    payment_mode: true,
                    appointment_priority: true,
                    doctor: {
                        select: {
                            name: true,
                            gender: true,
                            image: true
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
                    },
                    specialist: {
                        select: {
                            name: true
                        }
                    }
                },
            });

            if (data.status && data.status === "Approved") {
                const opdId = uID('OPDN');
                await tx.oPD.create({
                    data: {
                        id: opdId,
                        appointmentId: updatedAppointment.id,
                        patientId: updatedAppointment.patientId,
                        doctorId: updatedAppointment.doctorId
                    }
                });
            }

            return updatedAppointment; // ✅ Only return data from transaction
        });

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

        // ✅ Now send the response — only once
        return res.json({
            appointment,
            message: 'Appointment updated successfully'
        });

    } catch (error) {
        console.error(error);
        return res.status(400).send({
            message: error.message
        });
    }
};


export const printAppointment = async (req, res) => {
    try {
        const id = req.params.id
        const data = await prisma.appointment.findUnique({
            where: { id },
            include: {
                patient: {
                    select: { name: true, phone: true, email: true, address: true }
                },
                doctor: {
                    select: { name: true, gender: true, phone: true, department: true }
                }
            }
        })

        if (!data) return res.status(404).json({ message: "Appointment not found" })

        const templateData = {
            // header
            id,
            date: data?.appointment_date,
            // patient
            patientId: data?.patientId,
            name: data?.patient.name,
            address: data?.patient.address,
            phone: data?.patient.phone,
            email: data?.patient.email,
            // ambulance
            doctor: data?.doctor.name,
            shift: data?.shift,
            priority: data?.appointment_priority,
            status: data?.status,
            fees: data?.fees,
            // Amount
            subtotal: data?.fees,
            discount: data?.discount,
            tax: 0,
            grandTotal: data?.net_amount,
            // footer
            paymentInfo: `${data?.payment_mode}`,
        }

        genPdf(AppointmentInvoice(templateData), `Appointment Invoice-${id}`, res)

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
}