import { Router } from "express";
import adminDashboard from '../dashboardRoutes/adminDashboard.js'
import patientDashboard from '../dashboardRoutes/patientDashRoutes.js'
import doctorDashboard from '../dashboardRoutes/doctorDashboard.js'
import { verifyToken } from "../../middlewares/AuthMiddleware.js";
import { authorizedRole } from "../../middlewares/AuthorizationMiddlware.js";


const router = Router()

router.use('/admin', verifyToken, authorizedRole('admin'), adminDashboard)
router.use('/patient', verifyToken, authorizedRole('patient'), patientDashboard)
router.use('/doctor', verifyToken, authorizedRole('doctor'), doctorDashboard)


export default router