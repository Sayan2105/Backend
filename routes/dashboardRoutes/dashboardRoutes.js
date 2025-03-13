import { Router } from "express";
import adminDashboard from '../dashboardRoutes/adminDashboard.js'
import patientDashboard from '../dashboardRoutes/patientDashRoutes.js'
import doctorDashboard from '../dashboardRoutes/doctorDashboard.js'
import pharmacistDashboard from '../dashboardRoutes/pharmacistDashboard.js'
import receptionistDashboard from '../dashboardRoutes/receptionistDashboard.js'
import { verifyToken } from "../../middlewares/AuthMiddleware.js";
import { authorizedRole } from "../../middlewares/AuthorizationMiddlware.js";


const router = Router()

router.use('/admin', verifyToken, authorizedRole('admin'), adminDashboard)
router.use('/patient', verifyToken, authorizedRole('patient'), patientDashboard)
router.use('/doctor', verifyToken, authorizedRole('doctor'), doctorDashboard)
router.use('/pharmacist', verifyToken, authorizedRole(['pharmacist', 'admin']), pharmacistDashboard)
router.use('/receptionist', verifyToken, authorizedRole(['receptionist', 'admin']), receptionistDashboard)



export default router