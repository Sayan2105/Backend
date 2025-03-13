import { Router } from "express";
import { getRecepDashReport } from "../../Controller/dashboard/receptionistController.js";

const router = Router()


router.get('/dashReport', getRecepDashReport)



export default router