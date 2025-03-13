import prisma from '../../database/config.js'

export const getRecepDashReport = async (req, res) => {
    try {

        const [opds, appoitments,
            { _sum: { amount: opdIncome } },
            { _sum: { net_amount: appointmentIncome } }
        ] = await prisma.$transaction([
            prisma.oPD.count(),
            prisma.appointment.count(),
            prisma.payment.aggregate({ _sum: { amount: true } }),
            prisma.appointment.aggregate({
                _sum: { net_amount: true }
            })
        ])
        return res.json({ opds , appoitments , opdIncome , appointmentIncome})
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}