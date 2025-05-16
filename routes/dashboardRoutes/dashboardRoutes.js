import { Router } from "express";
import adminDashboard from '../dashboardRoutes/adminDashboard.js'
import patientDashboard from '../dashboardRoutes/patientDashRoutes.js'



const router = Router()

router.use('/admin', adminDashboard)
router.use('/patient', patientDashboard)


export default router