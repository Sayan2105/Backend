import { Router } from "express";
import adminDashboard from '../dashboardRoutes/adminDashboard.js'

const router = Router()


router.use('/admin', adminDashboard)


export default router