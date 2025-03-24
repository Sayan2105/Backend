import prisma from "../database/config.js"

export const authorizedRole = (...allowedRoles) => {
    return async (req, res, next) => {
        const { user } = req
        const permission = await prisma.permission.findMany({ where: { role: { name: user.role } } })
        console.log(permission);
      
        /*
        ------------------------------
        \
        \   here can also impliment authorization
        \
        ------------------------------
        */


        // const permission = await prisma.permission.findMany({ where: { role } })
        const flatedAllowedRoles = allowedRoles.flat()
        const role = req.user.role
        if (!flatedAllowedRoles.includes(role)) return res.status(401).json({ message: `Access Denied. Your role (${role}) does not have permission to access this resource` })
        return next()
    }
}