import { Router } from "express";
import { } from "../Controller/radiologyBill.js";
import { CheckPermission } from "../middlewares/checkPermission.js";
import { createPathologyBill, createPathologyReport, createPathSampleCollection, deletePathologyBill, getPathologyBillDetails, getPathologyBills, getPathologyReportDetails, getPathSampleCollectionDetails, updatePathologyBill, updatePathologyReport, updatePathSampleCollection, getRadiologyBillItems } from "../Controller/pathylogyBill.js";


const router = Router();

router.route('/')
    .post(CheckPermission('create:pathology_bill'), createPathologyBill)
    .get(CheckPermission('view:pathology_bill'), getPathologyBills)

router.route('/:id')
    .get(CheckPermission('view:pathology_bill'), getPathologyBillDetails)
    .put(CheckPermission('update:pathology_bill'), updatePathologyBill)
    .delete(CheckPermission('delete:pathology_bill'), deletePathologyBill)

router.route('/items/:ipdId')
    .get(getRadiologyBillItems)


// // Radiology Sample Collection

router.route('/sample-collection/:itemId')
    .post(CheckPermission('create:sample_collection'), createPathSampleCollection)
    .get(getPathSampleCollectionDetails)  // itemId is also unique
    .put(CheckPermission('update:sample_collection'), updatePathSampleCollection)


// // Radiology Report

router.route('/report/:itemId')
    .post(CheckPermission('create:pathology_report'), createPathologyReport)
    .get(getPathologyReportDetails)
    .put(CheckPermission('update:pathology_report'), updatePathologyReport)



export default router;