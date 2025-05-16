import { Router } from "express";
import { } from "../Controller/radiologyBill.js";
import { CheckPermission } from "../middlewares/checkPermission.js";
import { createPathologyBill, createPathologyReport, createPathSampleCollection, deletePathologyBill, getPathologyBillDetails, getPathologyBills, getPathologyReportDetails, getPathSampleCollectionDetails, updatePathologyBill, updatePathologyReport, updatePathSampleCollection, getPathologyBillItems , deletePathSampleCollection , deletePathologyReport } from "../Controller/pathylogyBill.js";


const router = Router();

router.route('/')
    .post(CheckPermission('create:Pathology Bill'), createPathologyBill)
    .get(CheckPermission('view:Pathology Bill'), getPathologyBills)

router.route('/:id')
    .get(CheckPermission('view:Pathology Bill'), getPathologyBillDetails)
    .put(CheckPermission('update:Pathology Bill'), updatePathologyBill)
    .delete(CheckPermission('delete:Pathology Bill'), deletePathologyBill)


// it is for opd or ipd lab investigations page
router.route('/items/:moduleId')
    .get(getPathologyBillItems)


// // Radiology Sample Collection

router.route('/sample-collection/:itemId')
    .post(CheckPermission('create:Sample Collection'), createPathSampleCollection)
    .get(getPathSampleCollectionDetails)  // itemId is also unique
    .put(CheckPermission('update:Sample Collection'), updatePathSampleCollection)
    .delete(CheckPermission('delete:Sample Collection'), deletePathSampleCollection)


// // Radiology Report

router.route('/report/:itemId')
    .post(CheckPermission('create:Pathology Report'), createPathologyReport)
    .get(getPathologyReportDetails)
    .put(CheckPermission('update:Pathology Report'), updatePathologyReport)
    .delete(CheckPermission('delete:Pathology Report'), deletePathologyReport)



export default router;