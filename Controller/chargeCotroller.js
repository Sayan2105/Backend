import prisma from '../database/config.js'


export const createCharge = async (req, res) => {
    try {

        const { opdId } = await req.params

        console.log({ opdId });


        const { charge } = await req.body

        const mappedCharges = charge.map((item) => {  // cause charge is an Array of objects (i and modifing each objects in array)
            const parsed = {
                opdId,
                chargeTypeId: Number(item.chargeTypeId),
                categoryId: Number(item.categoryId),
                chargeNameId: Number(item.chargeNameId),
                standard_charge: item.standard_charge,
                tpa: item.tpa,
                date: item.date,
                total: item.total,
                tax: item.tax,
                discount: item.discount,
                net_amount: item.net_amount
            }
            return parsed
        })


        await prisma.charge.createMany({
            data: mappedCharges
        })


        return res.send({
            message: 'Charge created successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}




export const deleteCharge = async (req, res) => {
    try {

        const id = await +req.params.id

        await prisma.charge.delete({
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



export const updateCharge = async (req, res) => {
    try {

        const id = await +req.params.id

        const { charge } = await req.body

        // cause here array of object will be come
        const extractedObj = charge[0]

        await prisma.charge.update({
            where: { id },
            data: {
                chargeTypeId: Number(extractedObj.chargeTypeId),
                categoryId: Number(extractedObj.categoryId),
                chargeNameId: Number(extractedObj.chargeNameId),
                standard_charge: extractedObj.standard_charge,
                tpa: extractedObj.tpa,
                date: extractedObj.date,
                total: extractedObj.total,
                tax: extractedObj.tax,
                discount: extractedObj.discount,
                net_amount: extractedObj.net_amount
            }
        })

        return res.send({
            message: 'Record updated successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getChargesList = async (req, res) => {
    try {

        const { opdId, date, page, limit } = req.query

        const condition = { opdId } // static

        if (date) condition.date = date

        // for pagination
        const Page = +page || 1
        const Limit = +limit || 10;
        const Skip = (page - 1) * limit


        const [data, total_count] = await prisma.$transaction([
            prisma.charge.findMany({
                where: condition,
                include: {
                    categoryId: false,
                    chargeTypeId: false,
                    chargeNameId: false,
                    chargeType: {
                        select: {
                            id: true,
                            charge_type: true
                        }
                    },
                    chargeNames: {
                        select: {
                            id: true,
                            name: true
                        }
                    }
                },
                skip: Skip ? Skip : 0,
                take: Limit,
                orderBy: {
                    id: 'desc'
                }
            }),

            prisma.charge.count({
                where: { opdId }
            })

        ])

        const total_pages = Math.ceil(total_count / Limit)

        return res.send({ data, total_pages })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getChargeDEtails = async (req, res) => {
    try {

        const id = +req.params.id

        const data = await prisma.charge.findUnique({
            where: { id },
            include: {
                chargeType: {
                    select: {
                        id: true,
                        charge_type: true
                    }
                },
                chargeCategory: {
                    select: {
                        id: true,
                        category: true
                    }
                },
                chargeNames: {
                    select: {
                        id: true,
                        name: true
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
        await prisma.$disconnect()
    }
}