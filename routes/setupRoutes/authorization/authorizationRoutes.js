import { Router } from "express";
import roleRoutes from './role.js'
import permissionRoutes from './permission.js'


const router = Router()

router.use('/role',  roleRoutes)
router.use('/permission', permissionRoutes)


export default router