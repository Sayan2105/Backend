import { Router } from "express";
import { createPathologyReport, deletePathologyReport, getPathologyReportDetails, updatePathologyReport } from "../../Controller/pathology/report.js";
import { CheckPermission } from '../../middlewares/checkPermission.js';


const router = Router();





router.route('/:itemId')
    .post(CheckPermission('create:Pathology Report'), createPathologyReport)
    .get(getPathologyReportDetails)
    .put(CheckPermission('update:Pathology Report'), updatePathologyReport)
    .delete(CheckPermission('delete:Pathology Report'), deletePathologyReport)





export default router;