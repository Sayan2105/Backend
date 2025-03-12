export const authorizedRole = (...allowedRoles) => {
    return (req, res, next) => {
        const flatedAllowedRoles = allowedRoles.flat()
        const role = req.user.role
        if (!flatedAllowedRoles.includes(role)) return res.status(401).json({ message: `Access Denied. Your role (${role}) does not have permission to access this resource` })
        return next()
    }
}