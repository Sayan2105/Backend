import prisma from '../../database/config.js'



export const createEvent = async (req, res) => {
    try {

        const { title, start, end, allDay } = req.body

        await prisma.events.create({
            data: {
                title,
                start,
                end,
                allDay
            }
        })

        return res.send({
            message: 'Event created successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const getEvents = async (req, res) => {
    try {
        const data = await prisma.events.findMany()
        return res.json(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}



export const deleteEvent = async (req, res) => {
    try {
        const id = +req.params.id
        console.log(id);
        
        await prisma.events.delete({ where: { id } })
        return res.json({ message: "Event deleted successfully" })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    } finally {
        await prisma.$disconnect()
    }
}