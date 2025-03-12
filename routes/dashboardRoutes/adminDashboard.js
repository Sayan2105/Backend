import { Router } from "express";
import { getAdminDashAppmtReport, getAdminDashIncExp, getAdminDashVisitors, getAdminDash_MM_IncExp } from '../../Controller/dashboard/adminDashboardController.js'


const router = Router()


router.get('/', getAdminDashIncExp)
router.get('/monthly', getAdminDash_MM_IncExp)
router.get('/visitors', getAdminDashVisitors)
router.get('/appointmentReport', getAdminDashAppmtReport)


export default router