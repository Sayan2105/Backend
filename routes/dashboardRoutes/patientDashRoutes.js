import { Router } from "express";
import { getPatientDashTotalCount, getPatientExpenseReport, getAppointmentReport, getPatientTotalExpenses } from "../../Controller/dashboard/patient.js";


const router = Router()

router.get('/totalCount', getPatientDashTotalCount)
router.get('/expenseReport', getPatientExpenseReport)
router.get('/appointmentReport', getAppointmentReport)
router.get('/totalExpenses', getPatientTotalExpenses)



export default router