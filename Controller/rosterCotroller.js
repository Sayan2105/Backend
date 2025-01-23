import prisma from '../database/config.js'

export const createRoster = async (req, res) => {
    try {

        const { staffId, shiftStartTime, shiftEndTime, shiftStartDate, shiftEndDate, shift, note } = req.body;

        await prisma.roster.create({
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

        return res.send({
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

        const { credentials, date, startDate, endDate } = req.query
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


        if (startDate && endDate) {
            condition.shiftStartDate = {
                gte: startDate,
                lte: endDate,
            }
        }


        const data = await prisma.roster.findMany({
            where: condition,
            include: {
                staff: {
                    select: {
                        name: true,
                        department: true
                    }
                }
            },
            orderBy: {
                id: 'desc'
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



