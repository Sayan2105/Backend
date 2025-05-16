import prisma from '../../database/config.js'



export const createMedicineGroup = async (req, res) => {
    try {
        const { name } = req.body
        await prisma.medicine_Group.create({
            data: { name }
        })
        return res.send({
            message: 'Record created successfully'
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const deleteMedicineGroup = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.medicine_Group.delete({
            where: { id }
        })
        return res.send({
            message: 'Record deleted successfully'
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}

export const getMedicineGroups = async (req, res) => {
    try {
        const data = await prisma.medicine_Group.findMany()
        return res.send(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



// Handlers for medicine company

export const createMedicineCompany = async (req, res) => {
    try {
        const { name } = req.body
        await prisma.medicine_Company.create({
            data: { name }
        })
        return res.send({
            message: 'Record created successfully'
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const deleteMedicineCompany = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.medicine_Company.delete({
            where: { id }
        })
        return res.send({
            message: 'Record deleted successfully'
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const getMedicineCompanies = async (req, res) => {
    try {
        const data = await prisma.medicine_Company.findMany()
        return res.send(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



// API Handlers for Medicine Units


export const createMedicineUnit = async (req, res) => {
    try {
        const { name } = req.body
        await prisma.medicine_Unit.create({
            data: { name }
        })
        return res.send({
            message: 'Record created successfully'
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const deleteMedicineUnit = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.medicine_Unit.delete({ where: { id } })

        return res.send({
            message: 'Record deleted successfully'
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getMedicineUnits = async (req, res) => {
    try {
        const data = await prisma.medicine_Unit.findMany()
        return res.send(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



// API Handlers for dose duration

export const createDoseDuration = async (req, res) => {
    try {
        const { duration } = req.body
        await prisma.dose_Duration.create({
            data: { duration }
        })
        return res.send({
            message: 'Record created successfully'
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const deleteDoseDuration = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.dose_Duration.delete({ where: { id } })
        return res.send({
            message: 'Record deleted successfully'
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getDoseDurations = async (req, res) => {
    try {
        const data = await prisma.dose_Duration.findMany()
        return res.send(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



// API handlers for Dose Interval


export const createDoseInterval = async (req, res) => {
    try {
        const { interval } = req.body
        await prisma.dose_Interval.create({
            data: { interval }
        })
        return res.send({
            message: 'Record created successfully'
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const deleteDoseInterval = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.dose_Interval.delete({ where: { id } })
        return res.send({
            message: 'Record deleted successfully'
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const getDoseIntervals = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.dose_Interval.findMany()
        return res.send(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



// API handlers for medicine category


export const createMedicineCategory = async (req, res) => {
    try {
        const { name } = req.body
        await prisma.medicine_Category.create({
            data: { name }
        })
        return res.send({
            message: 'Record created successfully'
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const deleteMedicineCategory = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.medicine_Category.delete({ where: { id } })
        return res.send({
            message: 'Record deleted successfully'
        })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}


export const getMedicineCategories = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.medicine_Category.findMany()
        return res.send(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}