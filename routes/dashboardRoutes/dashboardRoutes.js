import { Router } from "express";
import adminDashboard from '../dashboardRoutes/adminDashboard.js'
import patientDashboard from '../dashboardRoutes/patientDashRoutes.js'
import { verifyToken } from "../../middlewares/AuthMiddleware.js";
import { authorizedRole } from "../../middlewares/AuthorizationMiddlware.js";


const router = Router()

router.use('/admin', verifyToken, adminDashboard)
router.use('/patient', verifyToken, authorizedRole('patient'), patientDashboard)

export default router