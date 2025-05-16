import prisma from '../../database/config.js'
import { months } from '../../helpers/monthNames.js'
import { statusFillColor } from '../../helpers/fill.js'
import { roleBasedCondition } from '../../utils/roleBasedCondition.js'



export const getAdminDashTotalCount = async (req, res) => {
    try {

        const condition = roleBasedCondition(req)

        const [
            { _sum: { amount: opdIncome } },
            { _sum: { total_amount: purchasedMedicine } },
            { _sum: { net_amount: pharmacyIncome } },
            { _sum: { net_amount: appointmentIncome } },
            { _sum: { total_amount: pharmacyExpenses } },
            { _sum: { net_amount: radiologyIncome } },
            { _sum: { net_amount: pathologyIncome } },
            { _sum: { net_amount: ambulanceIncome } },
            { _sum: { net_amount: issueBloodIncome } },
            { _sum: { net_amount: issueBloodComponentIncome } },
            purchases, medicines, opds, ambulanceBills] = await prisma.$transaction([

                prisma.payment.aggregate({
                    _sum: { amount: true }
                }),

                prisma.purchaseMedicine.aggregate({
                    _sum: {
                        total_amount: true
                    }
                }),

                prisma.pharmacyBill.aggregate({ _sum: { net_amount: true } }),

                prisma.appointment.aggregate({
                    where: { status: "approved" },
                    _sum: { net_amount: true }
                }),

                prisma.purchaseMedicine.aggregate({
                    _sum: { total_amount: true }
                }),

                prisma.radiologyBill.aggregate({
                    _sum: { net_amount: true }
                }),

                prisma.pathologyBill.aggregate({
                    _sum: { net_amount: true }
                }),

                prisma.assignAmbulance.aggregate({
                    _sum: { net_amount: true }
                }),

                prisma.issueBlood.aggregate({
                    _sum: { net_amount: true }
                }),

                prisma.issueBloodComponent.aggregate({
                    _sum: { net_amount: true }
                }),


                prisma.purchaseMedicine.count(),

                prisma.medicine.count(),

                prisma.oPD.count({ where: condition }),

                prisma.assignAmbulance.count(),
            ])

        const expenses = (purchasedMedicine) // for adding more

        res.json({
            opdIncome,
            appointmentIncome,
            pharmacyIncome,
            radiologyIncome,
            pathologyIncome,
            expenses, opds,
            purchases,
            pharmacyExpenses,
            medicines,
            ambulanceIncome,
            bloodBankIncome: (issueBloodIncome + issueBloodComponentIncome),
        })
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}





export const getAdminDash_MM_IncExp = async (req, res) => {
    try {
        const { year } = req.query;
        const YEAR = year ? year : new Date().getFullYear();

        const startDate = `${YEAR}-01-01`;
        const endDate = `${YEAR}-12-31`;

        // Writing the right key (income, expenses) is mandatory
        const [paymentData, pharmacyData, purchaseMedicineData] = await prisma.$transaction([

            // For OPD income (payment model) - returns all 12 months
            prisma.$queryRaw`
                SELECT
                    m.month,
                    COALESCE(SUM(p.amount), 0) AS income
                FROM (
                    SELECT '01' AS month UNION ALL SELECT '02' UNION ALL SELECT '03'
                    UNION ALL SELECT '04' UNION ALL SELECT '05' UNION ALL SELECT '06'
                    UNION ALL SELECT '07' UNION ALL SELECT '08' UNION ALL SELECT '09'
                    UNION ALL SELECT '10' UNION ALL SELECT '11' UNION ALL SELECT '12'
                ) AS m
                LEFT JOIN payment p
                    ON m.month = DATE_FORMAT(p.date, '%m')
                    AND p.date BETWEEN ${startDate} AND ${endDate}
                GROUP BY m.month
                ORDER BY m.month ASC;
            `,

            // Monthly income for pharmacy
            prisma.$queryRaw`
                SELECT
                    DATE_FORMAT(date, '%m') AS month,
                    SUM(net_amount) AS income
                FROM pharmacyBill
                WHERE date BETWEEN ${startDate} AND ${endDate}
                GROUP BY month
                ORDER BY month ASC;
            `,

            // For medicine expenses (purchaseMedicine model)
            prisma.$queryRaw`
                SELECT
                    DATE_FORMAT(purchase_date, '%m') AS month,
                    SUM(total_amount) AS expenses
                FROM purchasemedicine
                WHERE purchase_date BETWEEN ${startDate} AND ${endDate}
                GROUP BY month
                ORDER BY month ASC;
            `
        ]);

        // Formatting income and expenses by month
        const monthMap = new Map();
        const mergedArray = [...paymentData, ...pharmacyData, ...purchaseMedicineData]; // Combine all arrays

        // Complexity: O(n + m + o) - linear time
        mergedArray.forEach((elem) => {
            if (monthMap.has(elem.month)) {
                const existingMonth = monthMap.get(elem.month); // (e.g., "01", "02")
                existingMonth.Expenses += elem.expenses ? +elem.expenses : 0;
                existingMonth.Income += elem.income ? +elem.income : 0;
            } else {
                // Add new month to the map
                monthMap.set(elem.month, {
                    month: months[elem.month], // (e.g., "January")
                    Income: elem.income ? +elem.income : 0, // Income is a custom key
                    Expenses: elem.expenses ? +elem.expenses : 0
                });
            }
        });

        // Convert the map values to an array and send the response
        res.json([...monthMap.values()]);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    } finally { await prisma.$disconnect() }
};




export const getAdminDashVisitors = async (req, res) => {
    try {

        const YEAR = new Date().getFullYear();
        const startDate = `${YEAR}-01-01`;
        const endDate = `${YEAR}-12-31`;

        const [
            { _count: opdVisitors },
            { _count: pharmacyVisitors },
            { _count: totalAppointments },
            { _count: radiologyVisitors },
            { _count: ambulanceVisitors },
            { _count: bloodBankVisitors },
            { _count: issueBloodComponentVisitors },
            { _count: pathologyVisitors }] = await prisma.$transaction([

                prisma.oPD.aggregate({
                    where: {
                        appointment: {
                            AND: [
                                { appointment_date: { gte: startDate } },
                                { appointment_date: { lte: endDate } },
                            ]
                        }
                    },
                    _count: true
                }),

                prisma.pharmacyBill.aggregate({
                    where: {
                        AND: [
                            { date: { gte: startDate } },
                            { date: { lte: endDate } },
                        ]
                    },
                    _count: true
                }),

                prisma.appointment.aggregate({
                    where: {
                        AND: [
                            { appointment_date: { gte: startDate } },
                            { appointment_date: { lte: endDate } },
                        ]
                    },
                    _count: true
                }),

                prisma.radiologyBill.aggregate({
                    where: {
                        AND: [
                            { date: { gte: startDate } },
                            { date: { lte: endDate } },
                        ]
                    },
                    _count: true
                }),


                prisma.pathologyBill.aggregate({
                    where: {
                        AND: [
                            { date: { gte: startDate } },
                            { date: { lte: endDate } },
                        ]
                    },
                    _count: true
                }),

                prisma.assignAmbulance.aggregate({
                    where: {
                        AND: [
                            { date: { gte: startDate } },
                            { date: { lte: endDate } },
                        ]
                    },
                    _count: true
                }),

                prisma.issueBlood.aggregate({
                    where: {
                        AND: [
                            { date: { gte: startDate } },
                            { date: { lte: endDate } },
                        ]
                    },
                    _count: true
                }),

                prisma.issueBloodComponent.aggregate({
                    where: {
                        AND: [
                            { date: { gte: startDate } },
                            { date: { lte: endDate } },
                        ]
                    },
                    _count: true
                }),

            ])

        const visitorsData = [
            { browser: "OPD", visitors: opdVisitors, fill: "var(--color-chrome)" },
            { browser: "Pharmacy", visitors: pharmacyVisitors, fill: "var(--color-other)" },
            { browser: "Appointment", visitors: totalAppointments, fill: "var(--color-firefox)" },
            { browser: "Radiology", visitors: radiologyVisitors, fill: "var(--color-safari)" },
            { browser: "Pathylogy", visitors: pathologyVisitors, fill: "var(--color-edge)" },
            { browser: "Ambulance", visitors: ambulanceVisitors, fill: "var(--color-arc)" },
            { browser: "Blood Bank", visitors: (bloodBankVisitors + issueBloodComponentVisitors), fill: "var(--color-opera)" },
        ]


        res.json(visitorsData)
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    } finally { await prisma.$disconnect() }
}



export const getAdminDashAppmtReport = async (req, res) => {
    try {
        const { year } = req.query;
        const YEAR = year ? year : new Date().getFullYear();

        const startDate = `${YEAR}-01-01`;
        const endDate = `${YEAR}-12-31`;

        const condition = roleBasedCondition(req) || {}

        condition.AND = [
            { appointment_date: { gte: startDate } },
            { appointment_date: { lte: endDate } }
        ]

        const [totalAppmts, status] = await prisma.$transaction([
            prisma.appointment.count({
                where: condition
            }),

            prisma.appointment.groupBy({
                where: condition,
                by: ['status'],
                _count: { id: true }
            })
        ])

        const mappedData = status.map(item => ({
            status: item.status,
            count: item._count.id,
            fill: statusFillColor[item.status]
        }));

        return res.json({ totalAppmts, status: mappedData })

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    } finally { await prisma.$disconnect() }
}