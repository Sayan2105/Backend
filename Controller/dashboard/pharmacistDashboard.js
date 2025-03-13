import prisma from '../../database/config.js'

export const getPharmDashPharmacyReport = async (req, res) => {
    try {
        const [pharmacyBills, purchases, medicines,
            { _sum: { net_amount: pharmacyIncome } },
            { _sum: { total_amount: expenses } }
        ] = await prisma.$transaction([
            prisma.pharmacyBill.count(),
            prisma.purchaseMedicine.count(),
            prisma.medicine.count(),
            prisma.pharmacyBill.aggregate({ _sum: { net_amount: true } }),
            prisma.purchaseMedicine.aggregate({
                _sum: { total_amount: true }
            })
        ])
        return res.json({ pharmacyIncome, pharmacyBills, purchases, expenses , medicines })
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    } finally { await prisma.$disconnect() }
}