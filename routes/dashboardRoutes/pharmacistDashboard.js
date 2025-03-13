import { Router } from "express";
import { getPharmDashPharmacyReport } from "../../Controller/dashboard/pharmacistDashboard.js";

const router = Router()


router.get('/pharmacyReport',  getPharmDashPharmacyReport)



export default router