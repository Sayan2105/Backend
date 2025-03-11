import { Router } from "express";
import { getDoctorDashTotalCount } from "../../Controller/dashboard/doctorDashboard.js";


const router = Router()


router.get('/totalCount/:id', getDoctorDashTotalCount)



export default router