import prisma from "../../database/config.js";
import { getPagination } from "../../helpers/pagination.js";



export const createOpdRoster = async (req, res) => {
    try {
        const { staffId, shiftStartDate, shiftEndDate, shiftStartTime, shiftEndTime, note, intervalMinutes, dutyAt, willTakeAppointment } = req.body;

        // Use UTC date parsing
        const startDate = new Date(shiftStartDate + 'T00:00:00Z');
        const endDate = new Date(shiftEndDate + 'T00:00:00Z');

        const existedRoster = await prisma.roster.findFirst({
            where: {
                staffId,
                shiftStartDate: { lte: endDate },
                shiftEndDate: { gte: startDate },
            }
        });


        if (existedRoster) {
            return res.status(409).json({
                message: 'Active roster already exists — cannot create a new one at this time.',
            });
        }


        const staff = await prisma.staff.findUnique({
            where: { id: staffId },
            select: { role: true }
        });

        if (!staff) return res.status(403).json({ message: 'Staff not found' });

        const data = await prisma.$transaction(async (tx) => {

            const roster = await tx.roster.create({
                data: {
                    staffId,
                    shiftStartDate: startDate,
                    shiftEndDate: endDate,
                    shiftStartTime,
                    shiftEndTime,
                    dutyAt,
                    intervalMinutes,
                    willTakeAppointment,
                    note
                },
                include: {
                    staff: {
                        select: {
                            name: true,
                            image: true,
                            gender: true,
                        }
                    }
                }
            });

            return roster

        });

        res.json({ message: 'Roster created successfully', data });

    } catch (error) {
        console.log("Error in createOpdRoster", error);
        res.status(400).json({ message: error.message });
    }
};


export const getOpdRosters = async (req, res) => {
    try {

        const { credentials, date, period, page, limit } = req.query
        const condition = {};

        const getISOdate = (date) => new Date(date).toISOString()

        if (credentials) {
            !isNaN(credentials)
                ? (condition.staffId = +credentials)  // if condition is numaric then assign id
                : (condition.staff = { name: { contains: credentials } })
        }

        if (date) {
            condition.OR = [
                { shiftStartDate: getISOdate(date) },
                { shiftEndDate: getISOdate(date) },
            ];
        }


        if (period && period.startDate && period.endDate) {
            condition.shiftStartDate = {
                gte: getISOdate(period.startDate),
                lte: getISOdate(period.endDate),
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

        const total_pages = Math.ceil(total_count / take) || 0

        return res.send({ data, total_pages })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const deleteOpdRoster = async (req, res) => {
    try {
        const id = await +req.params.id
        const data = await prisma.roster.delete({
            where: { id },
            select: { id: true }
        })
        return res.send({
            message: 'Roster deleted successfully',
            id: data.id
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const updateRoster = async (req, res) => {
    try {

        const { staffId, shiftStartDate, shiftEndDate, shiftStartTime, shiftEndTime, note, intervalMinutes, dutyAt, willTakeAppointment } = req.body;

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

        const isoStartDate = new Date(shiftStartDate).toISOString();
        const isoEndDate = new Date(shiftEndDate).toISOString();

        const roster = await prisma.roster.update({
            where: { id },
            data: {
                staffId,
                shiftStartDate: isoStartDate,
                shiftEndDate: isoEndDate,
                shiftStartTime,
                shiftEndTime,
                dutyAt,
                intervalMinutes,
                willTakeAppointment,
                note
            },
            include: {
                staff: {
                    select: {
                        name: true,
                        image: true,
                        gender: true,
                    }
                }
            }
        });

        return res.json({
            data: roster,
            message: 'Roster updated successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const getRosterForAppointmentById = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await prisma.roster.findFirst({
            where: { id: +id },
            select: {
                staffId: true,
                shiftStartDate: true,
                shiftEndDate: true,
                shiftStartTime: true,
                shiftEndTime: true,
                intervalMinutes: true,
                staff: {
                    select: {
                        name: true,
                        image: true,
                        gender: true,
                        specialist: true,
                        normal_fees: true,
                        emergency_fees: true,
                        qualification: true,
                        work_experience: true,
                    },
                },
                Appointment: { select: { time: true } }
            },
        });

        if (!data) {
            return res.status(404).json({ message: 'No roster details found for the specified ID.' });
        }


        const { Appointment, ...restData } = data

        const bookedSlots = Appointment.map((appointment) => appointment.time)

        res.json({ ...restData, bookedSlots })

    } catch (error) {
        console.log("Error in getDetailsForAppointment", error);
        res.status(400).json({ message: error.message });
    }
};


export const getAllOpdRosterDoctors = async (req, res) => {
    try {
        const { search, page, limit } = await req.query

        const now = new Date()

        // Will return who has active duty roster expired will be ignored
        const datedCondition = [
            {
                AND: [
                    { shiftStartDate: { lte: now } },
                    { shiftEndDate: { gte: now } }
                ]
            },
            { shiftStartDate: { gt: now } }
        ]

        const condition = { staff: { role: 'doctor' }, willTakeAppointment: true }

        if (search) {
            condition.OR = [
                { staff: { name: { contains: search } } },
                { staff: { specialist: { some: { name: { contains: search } } } } },
                { staff: { qualification: { contains: search } } },
                { staff: { work_experience: { contains: search } } }
            ]
        } else {
            condition.OR = datedCondition
        }

        const { take, skip } = getPagination(page, limit)

        const [data, total_count] = await prisma.$transaction([
            prisma.roster.findMany({
                where: condition,
                select: {
                    id: true,
                    staffId: true,
                    staff: {
                        select: {
                            name: true,
                            specialist: true,
                            qualification: true,
                            image: true,
                            gender: true,
                            work_experience: true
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

        const total_pages = Math.ceil(total_count / take) || 0

        return res.json({ data, total_pages })

    } catch (error) {
        console.log("Error in getAllOpdRosterDoctors", error);
        res.status(400).json({ message: error.message });
    }
}

