import prisma from '../../database/config.js'



export const createPathologyReport = async (req, res) => {
    try {

        const itemId = +req.params.itemId

        console.log('is Working', itemId);


        const { staffId, date, result, report } = req.body


        await prisma.pathologyReport.create({
            data: {
                itemId,
                staffId,
                date,
                result,
                reportValues: {
                    create: report
                }
            }
        })


        return res.json({ message: 'Record created successfully' })

    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}

// getting from item id coz it is also unique

export const getPathologyReportDetails = async (req, res) => {
    try {
        const itemId = +req.params.itemId
        const data = await prisma.pathologyReport.findUnique({
            where: { itemId },
            include: {
                reportValues: {
                    select: {
                        parameterId: true,
                        parameter: {
                            select: {
                                id: true,
                                name: true,
                                note: true,
                                from: true,
                                to: true,
                                unit: {
                                    select: { name: true }
                                },
                            }
                        },
                        reportValue: true
                    }
                },
                staff: {
                    select: { name: true }
                },
                item: {
                    select: {
                        testNameId: true,
                        testName: { select: { name: true } }
                    }
                },

            }
        })
        return res.json(data)
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const updatePathologyReport = async (req, res) => {
    try {
        const itemId = +req.params.itemId

        const { staffId, date, result, report } = req.body

        await prisma.pathologyReport.update({
            where: { itemId },
            data: {
                staffId,
                date,
                result,
                reportValues: {
                    deleteMany: {}, // Deletes all related report values
                    create: report
                }
            }
        })
        return res.json({ message: 'Record updated successfully' })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const deletePathologyReport = async (req, res) => {
    try {
        const itemId = +req.params.itemId
        await prisma.pathologyReport.delete({ where: { itemId } })
        return res.json({ message: 'Record deleted successfully' })
    } catch (error) {
        return res.status(400).json({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}