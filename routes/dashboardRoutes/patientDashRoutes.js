import { Router } from "express";
import { getPatientDashTotalCount, getPatientYearlyAppointmentsReport, getAppointmentStatusCount, getPatientTotalExpenses } from "../../Controller/dashboard/patientDashboard.js";


const router = Router()

router.get('/totalCount/:id', getPatientDashTotalCount)
router.get('/yearlyAppointments/:id', getPatientYearlyAppointmentsReport)
router.get('/statusCount/:id', getAppointmentStatusCount)
router.get('/totalExpenses/:id', getPatientTotalExpenses)



export default router