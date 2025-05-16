import { Router } from "express";
import { getAdminDashAppmtReport, getAdminDashVisitors, getAdminDashTotalCount, getAdminDash_MM_IncExp } from '../../Controller/dashboard/adminDashboardController.js'


const router = Router()


router.get('/', getAdminDashTotalCount)
router.get('/monthly', getAdminDash_MM_IncExp)
router.get('/visitors', getAdminDashVisitors)
router.get('/appointmentReport', getAdminDashAppmtReport)


export default router