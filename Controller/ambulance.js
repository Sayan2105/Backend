import prisma from "../database/config.js";
import { roleBasedCondition } from "../utils/roleBasedCondition.js";
import { getPagination } from "../helpers/pagination.js"
import { uID } from "../helpers/uidGenerator.js"


export const createAmbulance = async (req, res) => {
    try {
        const data = req.body
        await prisma.ambulance.create({
            data
        });
        res.status(201).json({ message: "Ambulance created successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}



export const getAmbulances = async (req, res) => {

    try {

        const { page, limit, search } = req.query;

        const condition = {}

        if (search) {
            !isNaN(search) ?
                condition.OR = [
                    { id: +search },
                    { yearMade: +search },
                ]
                :
                condition.OR = [
                    { vehicleNumber: { contains: search } },
                    { model: { contains: search } },
                    { driverName: { contains: search } },
                    { vehicleType: { contains: search } },
                ]
        }

        const { take, skip } = getPagination(page, limit);

        const [data, total_count] = await prisma.$transaction([
            prisma.ambulance.findMany({
                where: condition,
                take,
                skip,
                orderBy: {
                    id: 'desc',
                },
            }),
            prisma.ambulance.count({
                where: condition,
            }),
        ])

        const total_pages = Math.ceil(total_count / take) || 0

        res.status(200).json({ data, total_pages });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


export const deleteAmbulance = async (req, res) => {
    try {
        const { id } = req.params
        await prisma.ambulance.delete({
            where: {
                id: +id
            }
        })
        res.status(200).json({ message: "Ambulance deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


export const updateAmbulance = async (req, res) => {
    try {
        const id = +req.params.id
        const data = req.body
        await prisma.ambulance.update({
            where: { id },
            data
        })
        res.json({ message: "Ambulance updated successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}





// Assign Ambulance


export const createAssignAmbulance = async (req, res) => {
    try {
        const data = req.body
        const id = uID('AMBN')
        await prisma.assignAmbulance.create({
            data: { id, ...data, }
        });
        res.status(201).json({ message: "Ambulance assigned successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


export const updateAssignAmbulance = async (req, res) => {
    try {
        const { id } = req.params
        const data = req.body
        await prisma.assignAmbulance.update({
            where: { id },
            data
        })
        res.json({ message: "Record updated successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


export const deleteAssignAmbulance = async (req, res) => {
    try {
        const { id } = req.params
        await prisma.assignAmbulance.delete({ where: { id } })
        res.status(200).json({ message: "Record deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


export const getAssignAmbulances = async (req, res) => {
    try {
        const { page, limit, search } = req.query;

        const condition = roleBasedCondition(req, true)

        if (search) {
            !isNaN(search) ?
                condition.OR = [
                    { id: +search },
                    { patientId: +search },
                    { ambulanceId: +search }
                ]
                :
                condition.OR = [
                    { patient: { name: { contains: search } } },
                    { ambulance: { driverName: { contains: search } } },
                    { ambulance: { vehicleNumber: { contains: search } } },
                ]
        }

        const { take, skip } = getPagination(page, limit);

        const [data, total_count] = await prisma.$transaction([
            prisma.assignAmbulance.findMany({
                where: condition,
                select: {
                    id: true,
                    patientId: true,
                    patient: {
                        select: {
                            name: true,
                            address: true,
                            phone: true,
                            email: true,
                            image: true,
                            gender: true
                        }
                    },
                    ambulanceId: true,
                    ambulance: {
                        select: {
                            vehicleNumber: true,
                            model: true,
                            driverName: true,
                            driverContact: true,
                        }
                    },
                    chargeName: { select: { name: true } },
                    standard_charge: true,
                    total: true,
                    kilometers: true,
                    tax: true,
                    discount: true,
                    net_amount: true,
                },
                take,
                skip,
                orderBy: {
                    createdAt: 'desc'
                },
            }),
            prisma.assignAmbulance.count({
                where: condition,
            }),
        ])

        const total_pages = Math.ceil(total_count / take) || 0

        res.status(200).json({ data, total_pages });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}





export const getAssignedAmbulanceInfo = async (req, res) => {
    try {
        const { id } = req.params
        const data = await prisma.assignAmbulance.findUnique({
            where: { id },
            include: {
                patient: {
                    select: {
                        name: true,
                        address: true,
                        phone: true,
                        email: true,
                    }
                },
                ambulance: {
                    select: {
                        model: true,
                        vehicleNumber: true,
                        driverName: true,
                        driverContact: true,
                        driverLicenseNumber: true,
                    }
                },
                chargeType: {
                    select: {
                        charge_type: true,
                    }
                },
                chargeCategory: {
                    select: {
                        category: true,
                    }
                },
                chargeName: {
                    select: {
                        name: true,
                    }
                },
            }
        })

        res.status(200).json(data);

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}