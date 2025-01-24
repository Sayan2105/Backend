import prisma from '../database/config.js'
import passwordGenerator from '../helpers/passwordGenrator.js'


export const createAppointment = async (req, res) => {

    try {

        const { doctorId, patientId, fees, shift, appointment_date, appointment_priority, symptom_type, symptom_description, payment_mode, status, discount, alternative_address, reference, previous_medical_issue, message
        } = req.body;


        const data = await prisma.appointment.create({
            data: {
                doctorId: +doctorId,
                patientId: +patientId,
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
                message
            }
        })


        if (status && status === "approved") {
            const caseId = +passwordGenerator(4)
            console.log(caseId);
            await prisma.oPD.create({
                data: {
                    caseId,
                    appointmentId: data.id,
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

        const { status, search } = req.query;
        const condition = {};
        let id;


        if (status) {
            condition.status = status;
        } else {
            condition.OR = [
                { status: 'approved' },
                { status: 'cancelled' }
            ];
        }


        if (!isNaN(search)) {
            id = parseInt(search)
        }


        if (search) {

            condition.OR = [
                {
                    patient: { name: { contains: search } }
                },
                {
                    doctor: { name: { contains: search } }
                },
                {
                    patientId: id,
                },
                {
                    doctorId: id,
                }
            ];
        }


        const data = await prisma.appointment.findMany({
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
            orderBy: {
                id: 'desc'
            }

        });

        return res.send(data);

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

        const id = +req.params.id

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

        const id = +req.params.id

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
        const id = await +req.params.id
        const { status } = await req.body

        const data = await prisma.appointment.update({
            where: { id },
            data: { status }
        })


        if (status && status === "approved") {
            const caseId = +passwordGenerator(4)
            await prisma.oPD.create({
                data: {
                    caseId,
                    appointmentId: data.id,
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
