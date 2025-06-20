import prisma from '../../database/config.js'



// CHARGE UNIT SECTION

export const createRole = async (req, res) => {
    try {

        const { name } = req.body

        await prisma.role.create({
            data: { name }
        })

        return res.send({
            message: 'Record saved successfully'
        })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const getRoles = async (req, res) => {
    try {

        const data = await prisma.role.findMany()
        const promise = data.map(async role => {
            const count = await prisma.staff.count({ where: { role: role.name } })
            return { ...role, _count: count }
        })
        const mappedData = await Promise.all(promise)
        return res.json(mappedData)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}



export const getRoleDetails = async (req, res) => {
    try {
        const id = +req.params.id
        const data = await prisma.role.findUnique({ where: { id } })
        return res.json(data)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const deleteRole = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.role.delete({ where: { id } })
        return res.json({ message: 'Record deleted successfully' })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const updateRole = async (req, res) => {
    try {
        const id = +req.params.id
        const { name } = req.body
        await prisma.role.update({
            where: { id },
            data: { name }
        })
        return res.json({ message: 'Record updated successfully' })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}




//  provideing permission


export const createPermission = async (req, res) => {
    try {
        const roleId = +req.params.roleId

        const { name } = req.body
        await prisma.permission.create({
            data: {
                roleId,
                name
            }
        })

        res.json({ message: 'Permission granted successfully' })

    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const deletePermission = async (req, res) => {
    try {
        const id = +req.params.id
        await prisma.permission.delete({
            where: { id }
        })
        res.json({ message: 'Permission revoked successfully' })
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}


export const getPermissions = async (req, res) => {
    try {

        const { roleId, role , module} = req.query
        const condition = {}

        if (roleId) condition.roleId = +roleId
        if (role) condition.role = { name: role }


        const permissions = await prisma.permission.findMany({
            where: condition,
            select: {
                id: true,
                name: true
            }
        })

        res.json(permissions)
    } catch (error) {
        return res.status(400).send({
            message: error.message
        })
    }
}