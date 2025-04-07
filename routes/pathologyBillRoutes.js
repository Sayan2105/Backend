import { Router } from "express";
import { } from "../Controller/radiologyBill.js";
import { CheckPermission } from "../middlewares/checkPermission.js";
import { createPathologyBill, createPathologyReport, createPathSampleCollection, deletePathologyBill, getPathologyBillDetails, getPathologyBills, getPathologyReportDetails, getPathSampleCollectionDetails, updatePathologyBill, updatePathologyReport, updatePathSampleCollection } from "../Controller/pathylogyBill.js";


const router = Router();

router.route('/')
    .post(CheckPermission('create:pathology_bill'), createPathologyBill)
    .get(CheckPermission('view:pathology_bill'), getPathologyBills)

router.route('/:id')
    .get(CheckPermission('view:pathology_bill'), getPathologyBillDetails)
    .put(CheckPermission('update:pathology_bill'), updatePathologyBill)
    .delete(CheckPermission('delete:pathology_bill'), deletePathologyBill)


// // Radiology Sample Collection

router.route('/sample-collection/:itemId')
    .post(createPathSampleCollection)
    .get(getPathSampleCollectionDetails)  // itemId is also unique
    .put(updatePathSampleCollection)


// // Radiology Report

router.route('/report/:itemId')
    .post(createPathologyReport)
    .get(getPathologyReportDetails)
    .put(updatePathologyReport)



export default router;