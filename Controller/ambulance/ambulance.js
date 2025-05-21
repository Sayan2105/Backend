import prisma from "../../database/config.js";
import { getPagination } from "../../helpers/pagination.js";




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

