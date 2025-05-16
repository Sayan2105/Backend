import prisma from '../database/config.js'
import { uID } from '../helpers/uidGenerator.js'
import { getPagination } from '../helpers/pagination.js'
import { roleBasedCondition } from '../utils/roleBasedCondition.js'


export const createIpd = async (req, res) => {
    try {

        const {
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
        } = req.body;

        const id = uID('IPDNO')

        const data = await prisma.patient.findUnique({
            where: { id: patientId },
            select: {
                isInIpd: true
            }
        })

        if (data.isInIpd) return res.status(400).send({
            message: 'Patient is already in IPD'
        })

        await prisma.$transaction([

            prisma.iPD.create({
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
            }),
            prisma.setupBed.update({
                where: { id: bedId },
                data: {
                    status: 'Alloted'
                }
            }),
            prisma.patient.update({
                where: { id: patientId },
                data: {
                    isInIpd: true
                }
            })
        ])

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

        const {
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
        } = req.body;
        const id = req.params.id

        await prisma.$transaction(async (tx) => {

            const IPD = await tx.iPD.findUnique({
                where: { id },
                select: { bedId: true }
            })


            // order should be done before update
            await tx.setupBed.update({
                where: { id: IPD.bedId },
                data: {
                    status: 'Active'
                }
            })

            await tx.iPD.update({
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

            // new bed updated whether user is alloted changes or not
            await tx.setupBed.update({
                where: { id: bedId },
                data: {
                    status: 'Alloted'
                }
            })


            return res.json({
                message: 'IPD updated successfully'
            })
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

        await prisma.$transaction(async (tx) => {

            const IPD = await tx.iPD.findUnique({
                where: { id },
                select: { bedId: true, patientId: true }
            })

            await tx.iPD.delete({
                where: { id }
            })

            await tx.setupBed.update({
                where: { id: IPD.bedId },
                data: {
                    status: 'Active'
                }
            })

            await tx.patient.update({
                where: { id: IPD.patientId },
                data: {
                    isInIpd: false
                }
            })

            return res.json({
                message: 'IPD deleted successfully'
            })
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
                    { patient: { name: { contains: search } } },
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
                    Prescription: {
                        select: { id: true }
                    },
                    symptom_type: true,
                    patientId: true,
                    doctorId: true,
                    bedGroupId: true,
                    bedId: true,
                    casualty: true,
                    patient: { select: { name: true, phone: true, gender: true, image: true } },
                    doctor: { select: { name: true, gender: true, image: true } },
                    bedGroup: { select: { name: true } },
                    bed: { select: { name: true } }
                },
                skip,
                take,
                orderBy: {
                    createdAt: 'desc'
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


// only for editing purpose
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


export const getIpdOverview = async (req, res) => {
    try {

        const id = req.params.ipdId

        console.log(id)

        const data = await prisma.iPD.findUnique({
            where: { id },
            select: {
                id: true,
                patientId: true,
                patient: {
                    select: {
                        name: true,
                        phone: true,
                        age: true,
                        gender: true,
                        blood_group: true,
                        address: true,
                        email: true,
                        image: true,
                        guardian_name: true,
                        aadhar: true,
                        alergies: true
                    }
                },
                doctorId: true,
                doctor: {
                    select: {
                        name: true,
                        email: true,
                        image: true,
                        gender: true
                    }
                },
                Vitals: {
                    select: {
                        setup_VitalId: true,
                        vital: {
                            select: { name: true }
                        },
                        value: true,
                        date: true
                    }
                },
                symptom_description: true,
                Timeline: true,
                medications: {
                    select: {
                        medicine: { select: { name: true } },
                        category: { select: { name: true } },
                        time: true,
                        date: true,
                        dose: true,
                    }
                },
                Operation: {
                    select: {
                        id: true,
                        date: true,
                        ot_technician: true,
                        operationName: { select: { name: true } },
                        operationCategory: { select: { name: true } },
                    }
                },
                Charge: {
                    select: {
                        date: true,
                        chargeNames: { select: { name: true } },
                        standard_charge: true,
                        tpa: true,
                        net_amount: true,
                    }
                },
                Payment: {
                    select: {
                        id: true,
                        date: true,
                        payment_mode: true,
                        amount: true,
                    }
                },
                bed: {
                    select: {
                        name: true,
                        group: {
                            select: {
                                name: true,
                                floor: {
                                    select: { name: true }
                                }
                            }
                        }
                    }
                },
                Discharge: {
                    select: {
                        id: true,
                    }
                }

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


// Patient Treatment History
export const getIpdTreatmentHistory = async (req, res) => {
    try {
        const { page, limit, search, ipdId } = req.query

        const condition = {}

        if (ipdId) {
            const user = await prisma.iPD.findUnique({
                where: { id: ipdId },
                select: { doctorId: true, patientId: true }
            })
            req.user.role === 'doctor' ?
                (condition.AND = [{ doctorId: user.doctorId }, { patientId: user.patientId }])
                :
                (condition.patientId = user.patientId)
        }

        if (search) condition.date = search

        // pagination
        const { take, skip } = getPagination(page, limit)

        const [data, total_count] = await prisma.$transaction([
            prisma.iPD.findMany({
                where: condition,
                select: {
                    id: true,
                    date: true,
                    symptom_type: true,
                    casualty: true,
                    doctor: { select: { name: true } },
                    bedGroup: { select: { name: true } },
                    bed: { select: { name: true } }
                },
                skip,
                take,
                orderBy: {
                    createdAt: 'desc'
                }
            }),

            prisma.iPD.count({ where: condition }) // getting count conditionally too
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




// charges

export const getIpdBillByIpdId = async (req, res) => {
    try {

        const ipdId = req.params.ipdId

        const data = await prisma.iPD.findUnique({
            where: { id: ipdId },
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
                Charge: {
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