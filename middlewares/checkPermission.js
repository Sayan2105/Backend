import prisma from "../database/config.js"

export const CheckPermission = (permission) => {
    return async (req, res, next) => {
        const { user } = req
        const Permissions = await prisma.permission.findMany({ where: { role: { name: user.role } }, select: { name: true } })
        const isPermitted = Permissions.some(p => p.name === permission)

        //bypassing admin
        if (user.role === 'admin') return next()

        console.log(Permissions);
        console.log(permission);
        console.log(isPermitted);


        if (!isPermitted) {
            return res.status(401).json({
                message: `Access Denied. Your role (${user.role}) does not have permission to access this resource`,
                redirectTo: '/unauthorized'
            })
        }

        return next()
    }
}