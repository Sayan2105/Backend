import { Router } from "express";
import { CheckPermission } from '../../middlewares/checkPermission.js'

import { createRadiologyReport, getRadiologyReportDetails, updateRadiologyReport, deleteRadiologyReport } from "../../Controller/radiology/report.js";

const router = Router();



router.route('/:itemId')
    .post(CheckPermission('create:Radiology Report'), createRadiologyReport)
    .get(getRadiologyReportDetails)
    .put(CheckPermission('update:Radiology Report'), updateRadiologyReport)
    .delete(CheckPermission('delete:Radiology Report'), deleteRadiologyReport)



export default router;