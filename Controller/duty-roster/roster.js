import prisma from '../../database/config.js'
import { getPagination } from '../../helpers/pagination.js'

export const createRoster = async (req, res) => {
    try {

        const { staffId, shiftStartTime, shiftEndTime, shiftStartDate, shiftEndDate, shift, note } = req.body;

        const isAlreadyHaveRoster = await prisma.roster.findFirst({
            where: {
                staffId: +staffId,
                AND: [
                    { shiftStartDate: { lte: shiftEndDate } },
                    { shiftEndDate: { gte: shiftStartDate } },
                ],
            },
        });

        if (isAlreadyHaveRoster) return res.status(409).json({ message: 'Roster already exist for this date , please select another dates' })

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
    }
}


export const updateRoster = async (req, res) => {
    try {

        const { staffId, shiftStartTime, shiftEndTime, shiftStartDate, shiftEndDate, shift, note } = req.body;
        const id = +req.params.id

        const isAlreadyHaveRoster = await prisma.roster.findFirst({
            where: {
                staffId: +staffId,
                id: { not: id },
                AND: [
                    { shiftStartDate: { lte: shiftEndDate } },
                    { shiftEndDate: { gte: shiftStartDate } },
                ],
            },
        });

        if (isAlreadyHaveRoster) return res.status(409).json({ message: 'Roster already exist for this date , please select another dates' })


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


        if (period && period.startDate && period.endDate) {
            condition.shiftStartDate = {
                gte: period.startDate,
                lte: period.endDate,
            }
        }

        // Pagination
        const { skip, take } = getPagination(page, limit)


        const [data, total_count] = await prisma.$transaction([
            prisma.roster.findMany({
                where: condition,
                include: {
                    staff: {
                        select: {
                            name: true,
                            department: true,
                            gender: true,
                            image: true,
                        }
                    }
                },
                skip,
                take,
                orderBy: {
                    id: 'desc'
                }
            }),

            prisma.roster.count({ where: condition })
        ])

        const total_pages = Math.ceil(total_count / take)

        return res.send({ data, total_pages })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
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
    }
}



// this list is fetching by spicific date for book appointment  based on roster

export const getRosterdoctors = async (req, res) => {
    try {

        const { appointmentDate, specialistId } = req.query

        const condition = {
            staff: {
                role: { contains: 'doctor' },
                specialist: { some: { id: +specialistId } }
            },
        }

        if (appointmentDate) condition.OR = [
            {
                shiftStartDate: {
                    lte: appointmentDate
                },
                shiftEndDate: {
                    gte: appointmentDate
                }
            }
        ]


        const data = await prisma.roster.findMany({
            where: condition,
            select: {
                shift: true,
                staff: {
                    select: {
                        id: true,
                        name: true,
                        normal_fees: true,
                        emergency_fees: true,
                        image: true,
                        gender: true,
                        specialist: true,
                        work_experience: true,
                        qualification: true,
                    }
                }
            }
        })


        return res.json(data)

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


// It is created to check doctor is available or not and if yes then get his details
export const checkDoctorAvailability = async (req, res) => {

    try {
        const { doctorId, appointmentDate } = req.query

        const data = await prisma.roster.findFirst({
            where: {
                staffId: +doctorId,
                OR: [{
                    shiftStartDate: {
                        lte: appointmentDate
                    },
                    shiftEndDate: {
                        gte: appointmentDate
                    }
                }]
            },
            select: {
                shift: true,
                staff: {
                    select: {
                        id: true,
                        name: true,
                        normal_fees: true,
                        emergency_fees: true,
                        image: true,
                        gender: true,
                        specialist: true,
                        work_experience: true,
                        qualification: true,
                    }
                }
            }
        })

        return res.json(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}