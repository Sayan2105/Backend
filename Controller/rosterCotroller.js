import prisma from '../database/config.js'

export const createRoster = async (req, res) => {
    try {

        const { staffId, shiftStartTime, shiftEndTime, shiftStartDate, shiftEndDate, shift, note } = req.body;

        await prisma.roster.create({
            data: {
                staffId,
                shiftStartTime,
                shiftEndTime,
                shiftStartDate,
                shiftEndDate,
                shift,
                note
            }
        })

        return res.send({
            message: 'Roster created successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}




export const updateRoster = async (req, res) => {
    try {

        const { staffId, shiftStartTime, shiftEndTime, shiftStartDate, shiftEndDate, shift, note } = req.body;
        const id = +req.params.id

        await prisma.roster.update({
            where: { id },
            data: {
                staffId: +staffId,
                shiftStartTime,
                shiftEndTime,
                shiftStartDate,
                shiftEndDate,
                shift,
                note
            }
        })

        return res.json({
            message: 'Roster updated successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}




export const getRosterList = async (req, res) => {
    try {

        const { credentials, date, period, page, limit } = req.query
        const condition = {};

        if (credentials) {
            !isNaN(credentials)
                ? (condition.staffId = +credentials)  // if condition is numaric then assign id
                : (condition.staff = { name: { contains: credentials } })
        }


        if (date) {
            condition.OR = [
                { shiftStartDate: date },
                { shiftEndDate: date },
            ];
        }


        if (period.startDate && period.endDate) {
            condition.shiftStartDate = {
                gte: period.startDate,
                lte: period.endDate,
            }
        }

        // Pagination 
        const Page = +page || 1
        const Limit = +limit || 100
        const Skip = (page - 1) * Limit


        const [data, total_count] = await prisma.$transaction([
            prisma.roster.findMany({
                where: condition,
                include: {
                    staff: {
                        select: {
                            name: true,
                            department: true
                        }
                    }
                },
                skip: Skip,
                take: Limit,
                orderBy: {
                    id: 'desc'
                }
            }),

            prisma.roster.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / Limit)

        return res.send({ data, total_pages })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



// it is for filling data into form (for edit mode)

export const getRosterDetails = async (req, res) => {
    try {

        const id = +req.params.id

        const data = await prisma.roster.findUnique({
            where: { id },
            include: {
                staff: {
                    select: {
                        name: true,
                        role: true,
                    }
                }
            }
        })

        return res.send(data)

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const deleteRoster = async (req, res) => {

    try {

        const id = await +req.params.id

        await prisma.roster.delete({
            where: { id }
        })

        return res.send({
            message: 'Roster deleted successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



