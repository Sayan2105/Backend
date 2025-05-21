import prisma from '../../database/config.js';



export const createDischarge = async (req, res) => {
    try {
        const { ipdId, opdId } = req.query

        const { discharge_date, discharge_type, discharge_note, doctor, billingStatus } = req.body

        await prisma.$transaction(async (tx) => {

            const { _sum: { balance_amount: payment } } = await tx.payment.aggregate({
                where: { OR: [{ opdId }, { ipdId }] },
                _sum: { balance_amount: true }
            })


            if (payment !== 0) {
                return res.status(400).json({ message: `Balance amount is ${payment} you can't discharge patient` })
            }


            const patient = await tx.discharge.create({
                data: {
                    ipdId,
                    opdId,
                    discharge_date,
                    discharge_type,
                    discharge_note,
                    doctor,
                    billingStatus,
                },
                select: {
                    ipd: { select: { patientId: true } }
                }
            });

            if (discharge_type === 'Dead') {
                await tx.patient.update({
                    where: { id: patient.ipd.patientId },
                    data: { isAlive: false }
                })
            }
        })

        res.json({ message: "Patient discharged successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}



export const getDischargeInfo = async (req, res) => {
    try {

        const id = +req.params.id

        const data = await prisma.discharge.findUnique({
            where: { id }
        })

        res.json(data)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}


export const deleteDischarge = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.$transaction(async (tx) => {
            const data = await tx.discharge.delete({
                where: { id },
                select: { ipd: { select: { patientId: true } } }
            });

            await tx.patient.update({
                where: { id: data.ipd.patientId },
                data: { isAlive: true }
            })
        })
        res.json({ message: "Discharge deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}


export const updateDischarge = async (req, res) => {
    try {
        const id = +req.params.id
        const { discharge_date, discharge_type, discharge_note, doctor, billingStatus } = req.body
        await prisma.discharge.update({
            where: { id },
            data: {
                discharge_date,
                discharge_type,
                discharge_note,
                doctor,
                billingStatus,
            }
        })
        res.json({ message: "Discharge updated successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}