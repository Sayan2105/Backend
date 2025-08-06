import prisma from '../../database/config.js'
import { statusFillColor } from '../../helpers/fill.js'
import { months, orderedMonthKeys } from '../../helpers/monthNames.js'
import { roleBasedCondition } from '../../utils/roleBasedCondition.js'



export const getAdminDashTotalCount = async (req, res) => {
    try {

        const condition = roleBasedCondition(req)

        const [
            { _sum: { amount: opdIncome } },
            { _sum: { amount: ipdIncome } },
            { _sum: { total_amount: purchasedMedicine } },
            { _sum: { net_amount: pharmacyIncome } },
            { _sum: { net_amount: appointmentIncome } },
            { _sum: { total_amount: pharmacyExpenses } },
            { _sum: { net_amount: radiologyIncome } },
            { _sum: { net_amount: pathologyIncome } },
            { _sum: { net_amount: ambulanceIncome } },
            { _sum: { net_amount: issueBloodIncome } },
            { _sum: { net_amount: issueBloodComponentIncome } },
            purchases, medicines, opds, ipds] = await prisma.$transaction([

                prisma.payment.aggregate({
                    where: { opd: { isNot: null } },
                    _sum: { amount: true }
                }),

                prisma.payment.aggregate({
                    where: { ipd: { isNot: null } },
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

                prisma.iPD.count({ where: condition }),
            ])


        const expenses = (purchasedMedicine) // for adding more

        res.json({
            opdIncome,
            ipdIncome,
            appointmentIncome,
            pharmacyIncome,
            radiologyIncome,
            pathologyIncome,
            expenses,
            opds,
            ipds,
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
    }
}



export const getAdminDash_MM_IncExp = async (req, res) => {
    try {
        const { year, month, date } = req.query;

        const YEAR = year ? year : new Date().getFullYear();

        const startDate = `${YEAR}-01-01`;
        const endDate = `${YEAR}-12-31`;

        // default condition
        const condition = { date: { gte: startDate, lte: endDate } }

        if (month) condition.date = { gte: `${month}-01`, lte: `${month}-31` }
        if (date) condition.date = { equals: date }


        const paymentData = await prisma.payment.findMany({
            where: condition,
            select: {
                date: true,
                amount: true
            }
        });


        const pharmacyData = await prisma.pharmacyBill.findMany({
            where: condition,
            select: {
                date: true,
                net_amount: true
            }
        });


        const ambulanceData = await prisma.assignAmbulance.findMany({
            where: condition,
            select: {
                date: true,
                net_amount: true
            }
        });


        const issueBloodData = await prisma.issueBlood.findMany({
            where: condition,
            select: {
                date: true,
                net_amount: true
            }
        });

        const issueBloodComponentData = await prisma.issueBloodComponent.findMany({
            where: condition,
            select: {
                date: true,
                net_amount: true
            }
        });


        const purchaseMedicineData = await prisma.purchaseMedicine.findMany({
            where: condition,
            select: {
                date: true,
                total_amount: true
            }
        });


        const monthMap = new Map();

        // Initialize 12 months with zero values
        orderedMonthKeys.forEach(key => {
            monthMap.set(key, { month: months[key], Income: 0, Expenses: 0 })
        })

        // updating income and expenses if month is present

        paymentData.forEach(p => {
            const month = monthMap.get(p.date.split('-')[1])
            month.Income += p.amount
        })

        pharmacyData.forEach(p => {
            const month = monthMap.get(p.date.split('-')[1])
            month.Income += p.net_amount
        })

        ambulanceData.forEach(p => {
            const month = monthMap.get(p.date.split('-')[1])
            month.Income += p.net_amount
        })

        const bloodBankData = [...issueBloodData, ...issueBloodComponentData]

        bloodBankData.forEach(p => {
            const month = monthMap.get(p.date.split('-')[1])
            month.Income += p.net_amount
        })

        purchaseMedicineData.forEach(p => {
            const month = monthMap.get(p.date.split('-')[1])
            month.Expenses += p.total_amount
        })


        res.json([...monthMap.values()])


    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};



export const getAdminDashVisitors = async (req, res) => {
    try {
        const { year, month, date } = req.query;
        const YEAR = year ? year : new Date().getFullYear();
        const startDate = `${YEAR}-01-01`;
        const endDate = `${YEAR}-12-31`;

        // condition based on field
        const getCondition = (field, type = "string") => {
            const condition = {}
            if (type === "string") {
                condition[field] = { gte: startDate, lte: endDate }
                if (month) condition[field] = { gte: `${month}-01`, lte: `${month}-31` }
                if (date) condition[field] = { equals: date }
                return condition
            }

            condition[field] = { gte: new Date(startDate).toISOString(), lte: new Date(endDate).toISOString() }
            if (month) condition[field] = { gte: new Date(`${month}-01`).toISOString(), lte: new Date(`${month}-31`).toISOString() }
            if (date) condition[field] = { equals: new Date(date).toISOString() }
            return condition
        }

        const [
            { _count: opdVisitors },
            { _count: ipdVisitors },
            { _count: pharmacyVisitors },
            { _count: totalAppointments },
            { _count: radiologyVisitors },
            { _count: pathologyVisitors },
            { _count: ambulanceVisitors },
            { _count: bloodBankVisitors },
            { _count: issueBloodComponentVisitors }
        ] = await prisma.$transaction([

            prisma.oPD.aggregate({
                where: {
                    appointment: getCondition('date', "date")
                },
                _count: true
            }),

            prisma.iPD.aggregate({
                where: getCondition('date'),
                _count: true
            }),

            prisma.pharmacyBill.aggregate({
                where: getCondition('date'),
                _count: true
            }),

            prisma.appointment.aggregate({
                where: getCondition('date', "date"),
                _count: true
            }),

            prisma.radiologyBill.aggregate({
                where: getCondition('date'),
                _count: true
            }),


            prisma.pathologyBill.aggregate({
                where: getCondition('date'),
                _count: true
            }),

            prisma.assignAmbulance.aggregate({
                where: getCondition('date'),
                _count: true
            }),

            prisma.issueBlood.aggregate({
                where: getCondition('date'),
                _count: true
            }),

            prisma.issueBloodComponent.aggregate({
                where: getCondition('date'),
                _count: true
            }),
        ])


        const visitorsData = [
            { browser: "OPD", visitors: opdVisitors, fill: "var(--color-chrome)" },
            { browser: "IPD", visitors: ipdVisitors, fill: "var(--color-vivaldi)" },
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
    }
}



export const getAdminDashAppmtReport = async (req, res) => {
    try {
        const { year, month, date } = req.query;
        const YEAR = year ? year : new Date().getFullYear();

        const startDate = `${YEAR}-01-01`;
        const endDate = `${YEAR}-12-31`;

        const condition = roleBasedCondition(req) || {}

        condition.date = { gte: new Date(startDate).toISOString(), lte: new Date(endDate).toISOString() }

        if (month) condition.date = { gte: new Date(`${month}-01`).toISOString(), lte: new Date(`${month}-31`).toISOString() }
        if (date) condition.date = { equals: new Date(date).toISOString() }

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
    }
}