import { skip } from '@prisma/client/runtime/library';
import prisma from '../database/config.js'
import generateNumericPassword from '../helpers/passwordGenrator.js';


export const createStaff = async (req, res) => {

    try {

        const { name, role, fees, salary, designation, department, specialist, father_name, mother_name, gender, marital_status, blood_group, dob, date_of_joining, phone, emergency_contact, email, image, current_address, permanent_address, qualification, work_experience, note, PAN, national_identification_number, local_identification_number } = req.body;

        const staff = await prisma.staff.findFirst({
            where: { email }
        })

        if (staff) return res.status(401).send({ message: 'Staff already exists' })


        const password = generateNumericPassword()

        // const salt = await bcrypt.genSalt(10)

        // const hashedPassword = await bcrypt.hash(password, salt)

        // can mail password to staff

        await prisma.staff.create({
            data: {
                name,
                roleId: role,
                designation,
                department,
                fees,
                salary,
                specialist,
                father_name,
                mother_name,
                gender,
                marital_status,
                blood_group,
                dob,
                date_of_joining,
                phone,
                email,
                emergency_contact,
                image,
                current_address,
                permanent_address,
                qualification,
                work_experience,
                note,
                PAN,
                national_identification_number,
                local_identification_number,
                password,
            }
        })

        return res.send({
            message: 'Staff created successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}



export const getStaffDetails = async (req, res) => {

    try {

        const id = +req.params.id
        const { user } = req

        // if ((user.id !== id && user.role !== 'admin')) return res.status(403).json({ message: 'Your not authorized to perform this action' })

        const data = await prisma.staff.findUnique({
            where: { id },
            include: {
                role: true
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



// staffs list for human resourse page (also via search)

export const getStaffsList = async (req, res) => {

    try {

        const { search, page, limit } = await req.query

        const condition = {}

        if (search) {
            !isNaN(search) ? condition.id = parseInt(search)
                :
                condition.OR = [
                    { name: { contains: search } },
                    { role: { name: { contains: search } } },
                    { specialist: { contains: search } }
                ]
        }


        // Pagination
        const Page = +page || 1
        const Limit = +limit || 10
        const Skip = (Page - 1) * Limit



        const [data, total_count] = await prisma.$transaction([
            prisma.staff.findMany({
                where: condition,
                select: {
                    name: true,
                    id: true,
                    phone: true,
                    role: true,
                    image: true,
                    gender: true,
                    role: true,
                    specialist: true
                },
                skip: Skip,
                take: Limit,
                orderBy: {
                    id: 'desc'
                }
            }),

            prisma.staff.count({ where: condition })  // getting count based on search too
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




export const updateStaff = async (req, res) => {

    try {

        const { role, designation, department, specialist, name, father_name, mother_name, fees, salary, gender, marital_status, blood_group, dob, date_of_joining, phone, emergency_contact, email, image, current_address, permanent_address, qualification, work_experience, note, PAN, national_identification_number, local_identification_number } = req.body;

        const id = +req.params.id

        const user = req.user

        if (user.id !== +id && user.role !== 'admin') return res.status(403).json({ message: 'Your not authorized to perform this action' })

        const staff = await prisma.staff.findUnique({
            where: { id },
        });

        if (!staff) {
            return res.status(404).send({
                message: "Staff member not found"
            });
        }


        await prisma.staff.update({
            where: { id },
            data: {
                roleId: role,
                designation,
                department,
                specialist,
                name,
                father_name,
                mother_name,
                gender,
                marital_status,
                blood_group,
                dob,
                date_of_joining,
                phone,
                fees,
                salary,
                emergency_contact,
                email,
                image,
                current_address,
                permanent_address,
                qualification,
                work_experience,
                note,
                PAN,
                national_identification_number,
                local_identification_number
            }
        })

        return res.send({
            message: 'Details updated successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const deleteStaff = async (req, res) => {
    try {

        const id = +req.params.id

        await prisma.staff.delete({
            where: { id }
        })

        return res.send({
            message: 'Details deleted successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}


export const resetPassword = async (req, res) => {
    try {

        const { password } = await req.body

        const id = +req.params.id

        const user = req.user


        if ((user.id !== id && user.role !== 'admin')) return res.status(403).json({ message: 'Your not authorized to perform this action' })


        const staff = await prisma.staff.findFirst({
            where: { id }
        })

        if (!staff) {
            return res.status(400).send({
                message: 'Staff not found'
            })
        }

        // const salt = await bcrypt.genSalt(10)

        // const hashedPassword = await bcrypt.hash(password, salt)

        // can mail password to staff

        await prisma.staff.update({
            where: { id },
            data: {
                password
            }
        })

        return res.send({
            message: 'Password updated successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}




// this list is fetching by spicific date for book appointment  based on roster

export const getDoctorsList = async (req, res) => {
    try {

        const { appointmentDate } = req.query

        const condition = {
            staff: {
                role: { name: { contains: 'doctor' } }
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
                        fees: true,
                        specialist: true
                    }
                }
            }
        })


        return res.json(data)

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        prisma.$disconnect()
    }
}