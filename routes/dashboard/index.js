import { Router } from "express";
import adminDashboard from './admin.js'
import patientDashboard from './patient.js'



const router = Router()

router.use('/admin', adminDashboard)
router.use('/patient', patientDashboard)


export default router