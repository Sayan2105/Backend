import prisma from '../../database/config.js'
import { statusFillColor } from '../../helpers/fill.js';
import { months } from '../../helpers/monthNames.js'

// for supporting big int
BigInt.prototype.toJSON = function () {
    return this.toString();
};


export const getPatientDashTotalCount = async (req, res) => {
    try {
        const id = +req.params.id

        const [appointments, opds, pharmacies, radiology, pathology, issueBlood, issueBloodComponent, ambulance] = await prisma.$transaction([
            prisma.appointment.count({ where: { patientId: id } }),
            prisma.oPD.count({ where: { patientId: id } }),
            prisma.pharmacyBill.count({ where: { patientId: id } }),
            prisma.radiologyBill.count({ where: { patientId: id } }),
            prisma.pathologyBill.count({ where: { patientId: id } }),
            prisma.issueBlood.count({ where: { patientId: id } }),
            prisma.issueBloodComponent.count({ where: { patientId: id } }),
            prisma.assignAmbulance.count({ where: { patientId: id } }),
        ])

        res.json({
            appointments,
            opds,
            pharmacies,
            radiology,
            pathology,
            issueBlood,
            issueBloodComponent,
            ambulance
        })
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}



export const getPatientTotalExpenses = async (req, res) => {
    try {

        const id = +req.params.id

        const [{ _sum: { amount: payments } }, { _sum: { net_amount: pharmacyExpense } }] = await prisma.$transaction([
            prisma.payment.aggregate({
                where: {
                    opd: {
                        patientId: id
                    }
                },
                _sum: { amount: true }
            }),

            prisma.pharmacyBill.aggregate({
                where: { patientId: id },
                _sum: {
                    net_amount: true
                }
            })
        ])

        const expenses = (payments + pharmacyExpense)

        res.json({ expenses })

    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}



export const getPatientYearlyAppointmentsReport = async (req, res) => {
    try {
        const id = +req.params.id
        const { year } = req.query

        const YEAR = year ? year : new Date().getFullYear();

        const startDate = `${YEAR}-01-01`;
        const endDate = `${YEAR}-12-31`;

        const data = await prisma.$queryRaw`
       SELECT
    m.month,
    COALESCE(COUNT(a.appointment_date), 0) AS appointments
FROM (
    SELECT '01' AS month UNION ALL SELECT '02' UNION ALL SELECT '03'
    UNION ALL SELECT '04' UNION ALL SELECT '05' UNION ALL SELECT '06'
    UNION ALL SELECT '07' UNION ALL SELECT '08' UNION ALL SELECT '09'
    UNION ALL SELECT '10' UNION ALL SELECT '11' UNION ALL SELECT '12'
) AS m
LEFT JOIN appointment a
    ON m.month = DATE_FORMAT(a.appointment_date, '%m')  -- Fixed alias from p to a
    AND a.patientId = ${id}  -- Patient filter added to JOIN condition
    AND a.appointment_date BETWEEN ${startDate} AND ${endDate}  -- Date range
GROUP BY m.month
ORDER BY m.month ASC;
    `


        const mappedData = data.map((item) => (
            {
                ...item,
                appointments: Number(item.appointments),
                month: months[item.month]
            }
        ))

        return res.json(mappedData)

    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}




export const getAppointmentStatusCount = async (req, res) => {
    try {
        const id = +req.params.id

        const YEAR = new Date().getFullYear();

        const startDate = `${YEAR}-01-01`;
        const endDate = `${YEAR}-12-31`;

        const data = await prisma.appointment.groupBy({
            where: {
                patientId: id,
                AND: [
                    { appointment_date: { gte: startDate } },
                    { appointment_date: { lte: endDate } }
                ]
            },
            by: 'status',
            _count: { id: true }
        })

        const mappedData = data.map(item => ({
            status: item.status,
            count: item._count.id,
            fill: statusFillColor[item.status]
        }));


        res.json(mappedData)
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}