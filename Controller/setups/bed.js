import pkg from "@prisma/client";
import prisma from "../../database/config.js";
import { getPagination } from "../../helpers/pagination.js"

const { SetupBedStatus } = pkg;


export const createBedFloor = async (req, res) => {
    try {
        const { name, description } = req.body;

        await prisma.setupFloor.create({
            data: {
                name,
                description,
            },
        });

        return res.send({
            message: "Record created successfully",
        });
    } catch (error) {
        return res.status(400).send({
            message: error.message,
        });
    } finally {
        await prisma.$disconnect();
    }
};

export const getBedFloor = async (req, res) => {
    try {
        const data = await prisma.setupFloor.findMany({
            orderBy: { id: "desc" },
        });
        return res.json(data);
    } catch (error) {
        return res.status(400).send({
            message: error.message,
        });
    } finally {
        await prisma.$disconnect();
    }
};

export const deleteBedFloor = async (req, res) => {
    try {
        const id = +req.params.id;
        await prisma.setupFloor.delete({ where: { id } });
        return res.json({ message: "Record deleted successfully" });
    } catch (error) {
        return res.status(400).send({
            message: error.message,
        });
    } finally {
        await prisma.$disconnect();
    }
};

// currently inctive
export const updateBedFloor = async (req, res) => {
    try {
        const id = +req.params.id;
        const { name, description } = req.body;

        await prisma.setupFloor.update({
            where: { id },
            data: {
                name,
                description,
            },
        });
        return res.json({ message: "Record updated successfully" });
    } catch (error) {
        return res.status(400).send({
            message: error.message,
        });
    } finally {
        await prisma.$disconnect();
    }
};

// bed groups

export const createBedGroup = async (req, res) => {
    try {
        const { name, floorId, description } = req.body;
        await prisma.setupBedGroup.create({
            data: {
                name,
                floorId,
                description,
            },
        });

        return res.json({ message: "Record created successfully" });
    } catch (error) {
        return res.status(400).send({
            message: error.message,
        });
    }
};

export const updateBedGroup = async (req, res) => {
    try {
        const id = +req.params.id;
        const { name, floorId, description } = req.body;
        await prisma.setupBedGroup.update({
            where: { id },
            data: {
                name,
                floorId,
                description,
            },
        });

        return res.json({ message: "Record created successfully" });
    } catch (error) {
        return res.status(400).send({
            message: error.message,
        });
    }
};

export const deleteBedGroup = async (req, res) => {
    try {
        const id = +req.params.id;
        await prisma.setupBedGroup.delete({ where: { id } });
        return res.json({ message: "Record deleted successfully" });
    } catch (error) {
        return res.status(400).send({
            message: error.message,
        });
    }
};

export const getBedGroupDetails = async (req, res) => {
    try {
        const id = +req.params.id;
        const data = await prisma.setupBedGroup.findUnique({ where: { id } });
        return res.json(data);
    } catch (error) {
        return res.status(400).send({
            message: error.message,
        });
    }
};


export const getBedGroups = async (req, res) => {
    try {

        const data = await prisma.setupBedGroup.findMany({
            include: {
                floor: {
                    select: {
                        name: true
                    }
                },
            },
            orderBy: { id: "desc" },
        });
        return res.json(data);
    } catch (error) {
        return res.status(400).send({
            message: error.message,
        });
    }
};


// Setup bed

export const createSetupBed = async (req, res) => {
    try {
        const { name, groupId } = req.body;
        await prisma.setupBed.create({
            data: {
                name,
                groupId,
            },
        });

        return res.json({ message: "Record created successfully" });
    } catch (error) {
        return res.status(400).send({
            message: error.message,
        });
    }
};

export const updateSetupBed = async (req, res) => {
    try {
        const id = +req.params.id;
        const { name, groupId, status } = req.body;
        await prisma.setupBed.update({
            where: { id },
            data: {
                name,
                groupId,
                status
            },
        });

        return res.json({ message: "Record created successfully" });
    } catch (error) {
        return res.status(400).send({
            message: error.message,
        });
    }
};

export const deleteSetupBed = async (req, res) => {
    try {
        const id = +req.params.id;
        await prisma.setupBed.delete({ where: { id } });
        return res.json({ message: "Record deleted successfully" });
    } catch (error) {
        return res.status(400).send({
            message: error.message,
        });
    }
};


export const getSetupBeds = async (req, res) => {
    try {

        const { page, limit, search } = req.query;

        const conditions = {};

        if (search) {
            !isNaN(search) ? (conditions.AND = [
                { groupId: +search },
                { status: SetupBedStatus['Active'] }
            ])
                :
                (conditions.OR = [
                    { status: SetupBedStatus[search] },
                    { name: { contains: search } },
                    { group: { name: { contains: search } } },
                    { group: { floor: { name: { contains: search } } } }
                ]
                )
        }

        const { take, skip } = getPagination(page, limit);

        const [data, total_count] = await prisma.$transaction([
            prisma.setupBed.findMany({
                where: conditions,
                include: {
                    group: {
                        select: {
                            name: true,
                            floor: { select: { id: true, name: true } }
                        }
                    },
                },
                skip,
                take,
                orderBy: { id: "desc" },
            }),
            prisma.setupBed.count({ where: conditions })
        ])

        const total_pages = Math.ceil(total_count / take) || 1;

        return res.json({ data, total_pages });
    } catch (error) {
        return res.status(400).send({
            message: error.message,
        });
    }
};