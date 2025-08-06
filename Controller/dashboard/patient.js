import prisma from '../../database/config.js';
import { statusFillColor } from '../../helpers/fill.js';
import { months } from '../../helpers/monthNames.js';

// for supporting big int
BigInt.prototype.toJSON = function () {
    return this.toString();
};


export const getPatientDashTotalCount = async (req, res) => {
    try {

        const { user } = req
        const condition = { patientId: user.id }

        const [appointments, opds, ipds, pharmacies, radiology, pathology, issueBlood, issueBloodComponent, ambulance] = await prisma.$transaction([
            prisma.appointment.count({ where: condition }),
            prisma.oPD.count({ where: condition }),
            prisma.iPD.count({ where: condition }),
            prisma.pharmacyBill.count({ where: condition }),
            prisma.radiologyBill.count({ where: condition }),
            prisma.pathologyBill.count({ where: condition }),
            prisma.issueBlood.count({ where: condition }),
            prisma.issueBloodComponent.count({ where: condition }),
            prisma.assignAmbulance.count({ where: condition }),
        ])

        res.json({
            appointments,
            opds,
            ipds,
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
    }
}



export const getPatientTotalExpenses = async (req, res) => {
    try {

        const { user } = req
        const condition = { patientId: user.id }


        const [
            { _sum: { amount: payments } },
            { _sum: { net_amount: pharmacyExpense } },
            { _sum: { net_amount: ambulance } },
            { _sum: { net_amount: issueBloodExpense } },
            { _sum: { net_amount: issueBloodComponentExpense } },
            { _sum: { net_amount: radiologyExpense } },
            { _sum: { net_amount: pathologyExpense } },
            { _sum: { net_amount: appointmentExpense } }
        ] = await prisma.$transaction([
            prisma.payment.aggregate({
                where: {
                    OR: [
                        { opd: condition },
                        { ipd: condition }
                    ]
                },
                _sum: { amount: true }
            }),

            prisma.pharmacyBill.aggregate({
                where: condition,
                _sum: {
                    net_amount: true
                }
            }),

            prisma.assignAmbulance.aggregate({
                where: condition,
                _sum: {
                    net_amount: true
                }
            }),

            prisma.issueBlood.aggregate({
                where: condition,
                _sum: {
                    net_amount: true
                }
            }),

            prisma.issueBloodComponent.aggregate({
                where: condition,
                _sum: {
                    net_amount: true
                }
            }),

            prisma.radiologyBill.aggregate({
                where: condition,
                _sum: {
                    net_amount: true
                }
            }),

            prisma.pathologyBill.aggregate({
                where: condition,
                _sum: {
                    net_amount: true
                }
            }),

            prisma.appointment.aggregate({
                where: { status: "Approved", patientId: user.id },
                _sum: { net_amount: true }
            }),

        ])


        const expenses = (payments + pharmacyExpense + ambulance + issueBloodExpense + issueBloodComponentExpense + radiologyExpense + pathologyExpense + appointmentExpense)

        res.json({ expenses })

    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}



export const getPatientExpenseReport = async (req, res) => {
    try {

        const { user } = req

        const { year, month, date } = req.query;

        const YEAR = year ? year : new Date().getFullYear();

        const startDate = `${YEAR}-01-01`;
        const endDate = `${YEAR}-12-31`;

        if (user.role !== 'patient') return res.status(400).json({ message: 'You are not authorized to access this route' })

        // default
        const getCondition = (type = 'string') => {
            let condition = {}
            if (type === 'string') {
                condition = { gte: startDate, lte: endDate }
                if (month) condition = { gte: `${month}-01`, lte: `${month}-31` }
                if (date) condition = { equals: date }
                return condition
            }
            condition = { gte: new Date(startDate).toISOString(), lte: new Date(endDate).toISOString() }
            if (month) condition = { gte: new Date(`${month}-01`).toISOString(), lte: new Date(`${month}-31`).toISOString() }
            if (date) condition = { equals: new Date(date).toISOString() }
            return condition
        }

        const paymentData = await prisma.payment.findMany({
            where: {
                OR: [{ opd: { patientId: user.id } }, { ipd: { patientId: user.id } }],
                date: getCondition()
            },
            select: {
                date: true,
                amount: true
            },
            orderBy: {
                date: 'asc'
            }
        });


        const ambulancePaymentData = await prisma.assignAmbulance.findMany({
            where: {
                patientId: user.id,
                date: getCondition()
            },
            select: {
                date: true,
                net_amount: true
            },
            orderBy: {
                date: 'asc'
            }
        });


        const pharmacyPaymentData = await prisma.pharmacyBill.findMany({
            where: {
                patientId: user.id,
                date: getCondition()
            },
            select: {
                date: true,
                net_amount: true
            },
            orderBy: {
                date: 'asc'
            }
        });


        const radiologyPaymentData = await prisma.radiologyBill.findMany({
            where: {
                patientId: user.id,
                date: getCondition()
            },
            select: {
                date: true,
                net_amount: true
            },
            orderBy: {
                date: 'asc'
            }
        });

        const pathologyPaymentData = await prisma.pathologyBill.findMany({
            where: {
                patientId: user.id,
                date: getCondition()
            },
            select: {
                date: true,
                net_amount: true
            },
            orderBy: {
                date: 'asc'
            }
        });

        const issueBloodPaymentData = await prisma.issueBlood.findMany({
            where: {
                patientId: user.id,
                date: getCondition()
            },
            select: {
                date: true,
                net_amount: true
            },
            orderBy: {
                date: 'asc'
            }
        });

        const issueBloodComponentPaymentData = await prisma.issueBloodComponent.findMany({
            where: {
                patientId: user.id,
                date: getCondition()
            },
            select: {
                date: true,
                net_amount: true
            },
            orderBy: {
                date: 'asc'
            }
        });


        const appointmentExpense = await prisma.appointment.findMany({
            where: {
                patientId: user.id,
                status: "Approved",
                date: getCondition('date')
            },
            select: {
                date: true,
                net_amount: true
            },
            orderBy: {
                date: 'asc'
            }
        })


        // only for formating date
        const appExpense = appointmentExpense.map(e => ({
            ...e,
            date: new Date(e.date).toISOString().split('T')[0],
        }))



        const Payments = [...paymentData, ...ambulancePaymentData, ...pharmacyPaymentData, ...radiologyPaymentData, ...pathologyPaymentData, ...issueBloodPaymentData, ...issueBloodComponentPaymentData, ...appExpense]

        const sortedPayments = Payments.sort((a, b) => new Date(a.date) - new Date(b.date));


        // was working here i dont want whole months
        const expenseMap = new Map()

        sortedPayments.forEach(e => {
            const existed = expenseMap.get(e.date.split('-')[1])
            if (existed) {
                existed.Expense += e.amount || e.net_amount
            } else {
                expenseMap.set(e.date.split('-')[1], {
                    month: months[e.date.split('-')[1]],
                    Expense: e.amount || e.net_amount
                })
            }
        })

        return res.json([...expenseMap.values()])

    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}



export const getAppointmentReport = async (req, res) => {
    try {

        const { user } = req

        const { year, month, date } = req.query;

        const YEAR = year ? year : new Date().getFullYear();

        const startDate = `${YEAR}-01-01`;
        const endDate = `${YEAR}-12-31`;

        let condition = { gte: new Date(startDate).toISOString(), lte: new Date(endDate).toISOString() }

        if (month) condition = { gte: new Date(`${month}-01`).toISOString(), lte: new Date(`${month}-31`).toISOString() }
        if (date) condition = { equals: new Date(date).toISOString() }


        const [data, total] = await prisma.$transaction([

            prisma.appointment.groupBy({
                where: {
                    patientId: user.id,
                    date: condition
                },
                by: 'status',
                _count: { id: true },
            }),

            prisma.appointment.count({
                where: {
                    patientId: user.id,
                    date: condition
                }
            })
        ])


        // const total_app


        const mappedData = data.map(item => ({
            status: item.status,
            count: item._count.id,
            fill: statusFillColor[item.status]
        }));

        res.json({ appointments: mappedData, total })
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}