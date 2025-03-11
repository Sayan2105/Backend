import prisma from '../../database/config.js'

// for supporting big int
BigInt.prototype.toJSON = function () {
    return this.toString();
};


export const getDoctorDashTotalCount = async (req, res) => {
    try {
        const id = +req.params.id

        const [appointments, opds, statusCount] = await prisma.$transaction([
            prisma.appointment.count({ where: { doctorId: id } }),
            prisma.oPD.count({ where: { appointment: { doctorId: id } } }),

            prisma.appointment.groupBy({
                where: { doctorId: id },
                by: ['status'],
                _count: {
                    id: true
                }
            })
        ])

        const appointment = statusCount.map(item => ({
            status: item.status,
            count: item._count.id,
        }));

        res.json({ appointments, opds, appointment })
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}