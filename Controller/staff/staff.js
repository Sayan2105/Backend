import { config } from 'dotenv';
import prisma from '../../database/config.js';
import { getPagination } from '../../helpers/pagination.js';
import { removeImage } from '../../utils/remove-image.js';
config()


export const createStaff = async (req, res) => {

    try {

        const parsedBody = {}

        Object.entries(req.body).forEach(([key, value]) => {
            parsedBody[key] = JSON.parse(value)
        })

        const { specializationId, ...rest } = parsedBody;

        const staff = await prisma.staff.findFirst({
            where: { email: parsedBody.email }
        })

        if (staff) return res.status(401).send({ message: 'Staff already exists' })

        const patient = await prisma.patient.findUnique({ where: { email: parsedBody.email } })

        if (patient) return res.status(400).send({ message: 'This email already exists with different role' })


        // const password = generateNumericPassword()
        const password = '12345678'



        // const salt = await bcrypt.genSalt(10)

        // const hashedPassword = await bcrypt.hash(password, salt)

        // can mail password to staff


        const getFilename = key => req.files[key] ? req.files[key][0].filename : null

        const data = await prisma.staff.create({
            data: {
                ...rest,
                password,
                image: getFilename('image'),
                aadhar_image: getFilename('aadhar_image'),
                pan_image: getFilename('pan_image'),
                diploma_image: getFilename('diploma_image'),
                masters_image: getFilename('masters_image'),
                graduation_image: getFilename('graduation_image'),
                license_image: getFilename('license_image'),
                specialist: {
                    connect: specializationId && specializationId.map(id => ({ id }))
                }
            }
        })

        // sendMail({
        //     to: data.email,
        //     subject: "Account Created",
        //     html: sendStaffPasswordEmail({
        //         staffName: data.name,
        //         email: data.email,
        //         role: data.role,
        //         departmentName: data.department,
        //         password: data.password
        //     })
        // })

        return res.send({
            message: 'Staff created successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const getStaffDetails = async (req, res) => {

    try {

        const id = +req.params.id

        const data = await prisma.staff.findUnique({
            where: { id },
            include: {
                specialist: true
            }
        })

        return res.send(data)

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const getStaffsList = async (req, res) => {

    try {

        const { search, page, limit } = await req.query

        const condition = {}

        if (search) {
            !isNaN(search) ? condition.id = parseInt(search)
                :
                condition.OR = [
                    { name: { contains: search } },
                    { role: { contains: search } }
                ]
        }


        // Pagination
        const { take, skip } = getPagination(page, limit)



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
                skip,
                take,
                orderBy: {
                    id: 'desc'
                }
            }),

            prisma.staff.count({ where: condition })  // getting count based on search too
        ])

        const total_pages = Math.ceil(total_count / take) || 0

        return res.send({ data, total_pages })

    } catch (error) {

        return res.status(400).send({
            message: error.message
        })

    }
}


export const updateStaff = async (req, res) => {

    try {

        const id = +req.params.id

        const parsedBody = {}

        for (const key in req.body) {
            parsedBody[key] = JSON.parse(req.body[key])
        }

        const { specializationId, ...rest } = parsedBody;

        const patient = await prisma.patient.findUnique({ where: { email: parsedBody.email } })

        if (patient) return res.status(400).send({ message: 'This email already exists with different role' })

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


        const getFilename = key => req.files[key] ? req.files[key][0].filename : staff[key]


        await prisma.staff.update({
            where: { id },
            data: {
                ...rest,
                image: getFilename('image'),
                aadhar_image: getFilename('aadhar_image'),
                pan_image: getFilename('pan_image'),
                diploma_image: getFilename('diploma_image'),
                masters_image: getFilename('masters_image'),
                graduation_image: getFilename('graduation_image'),
                license_image: getFilename('license_image'),
                specialist: {
                    set: specializationId.map(id => ({ id })) // set will replace all previous specializations
                }
            },
        })


        // removing old image
        if (req.files.image) await removeImage(staff.image)
        if (req.files.aadhar_image) await removeImage(staff.aadhar_image)
        if (req.files.pan_image) await removeImage(staff.pan_image)
        if (req.files.diploma_image) await removeImage(staff.diploma_image)
        if (req.files.graduation_image) await removeImage(staff.graduation_image)
        if (req.files.masters_image) await removeImage(staff.masters_image)
        if (req.files.license_image) await removeImage(staff.license_image)



        return res.send({
            message: 'Details updated successfully'
        })


    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const deleteStaff = async (req, res) => {
    try {

        const id = +req.params.id

        const staff = await prisma.staff.delete({
            where: { id }
        })

        if (staff.image) await removeImage(staff.image)

        return res.send({
            message: 'Details deleted successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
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
    }
}


// for public homepage

export const getDoctorsForHomePage = async (req, res) => {

    try {

        const { search, page, limit, role } = await req.query

        const condition = { role }

        if (search) {
            !isNaN(search) ? condition.id = parseInt(search)
                :
                condition.OR = [
                    { name: { contains: search } },
                    { specialist: { some: { name: { contains: search } } } },
                    { qualification: { contains: search } }
                ]
        }


        // Pagination
        const { take, skip } = getPagination(page, limit)



        const [data, total_count] = await prisma.$transaction([
            prisma.staff.findMany({
                where: condition,
                select: {
                    name: true,
                    id: true,
                    phone: true,
                    image: true,
                    specialist: true,
                    work_experience: true,
                    qualification: true,
                },
                skip,
                take,
                orderBy: {
                    id: 'desc'
                }
            }),

            prisma.staff.count({ where: condition })  // getting count based on search too
        ])

        const total_pages = Math.ceil(total_count / take) || 0

        return res.send({ data, total_pages })

    } catch (error) {

        return res.status(400).send({
            message: error.message
        })

    }
}


export const createAdmin = async (req, res) => {

    try {

        const parsedBody = {}

        Object.entries(req.body).forEach(([key, value]) => {
            parsedBody[key] = JSON.parse(value)
        })

        const { secretKey, ...rest } = parsedBody;


        if (secretKey && rest.role === 'admin' && secretKey !== process.env.ADMIN_SECRET) {
            return res.status(401).send({ message: 'Invalid secret key' })
        }

        const staff = await prisma.staff.findFirst({
            where: { email: parsedBody.email }
        })

        if (staff) return res.status(401).send({ message: 'Staff already exists' })

        const patient = await prisma.patient.findUnique({ where: { email: parsedBody.email } })

        if (patient) return res.status(400).send({ message: 'This email already exists with different role' })


        // const salt = await bcrypt.genSalt(10)

        // const hashedPassword = await bcrypt.hash(password, salt)

        // can mail password to staff


        await prisma.staff.create({
            data: {
                ...rest,
            }
        })

        return res.send({
            message: 'Admin created successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}
