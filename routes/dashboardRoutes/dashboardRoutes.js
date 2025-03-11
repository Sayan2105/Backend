import { Router } from "express";
import adminDashboard from '../dashboardRoutes/adminDashboard.js'
import patientDashboard from '../dashboardRoutes/patientDashRoutes.js'
import doctorDashboard from '../dashboardRoutes/doctorDashboard.js'

const router = Router()


router.use('/admin', adminDashboard)
router.use('/patient', patientDashboard)
router.use('/doctor', doctorDashboard)


export default router