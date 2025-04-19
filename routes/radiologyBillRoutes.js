import { Router } from "express";
import { createRadiologyBill, getRadiologyBillDetails, getRadiologyBills, getRadiologyBillItems, updateRadiologyBill, deleteRadiologyBill, createRadiologySampleCollection, getRadioSampleCollectionDetails, updateRadiologySampleCollection, createRadiologyReport, getRadiologyReportDetails, updateRadiologyReport } from "../Controller/radiologyBill.js";
import { CheckPermission } from "../middlewares/checkPermission.js";


const router = Router();

router.route('/')
    .post(CheckPermission('create:radiology_bill'), createRadiologyBill)
    .get(CheckPermission('view:radiology_bill'), getRadiologyBills)

router.route('/:id')
    .get(CheckPermission('view:radiology_bill'), getRadiologyBillDetails)
    .put(CheckPermission('update:radiology_bill'), updateRadiologyBill)
    .delete(CheckPermission('delete:radiology_bill'), deleteRadiologyBill)

router.route('/items/:ipdId')
    .get(getRadiologyBillItems)

// Radiology Sample Collection

router.route('/sample-collection/:itemId')
    .post(CheckPermission('create:sample_collection'), createRadiologySampleCollection)
    .get(getRadioSampleCollectionDetails)  // itemId is also unique
    .put(CheckPermission('update:sample_collection'), updateRadiologySampleCollection)


// Radiology Report

router.route('/report/:itemId')
    .post(CheckPermission('create:radiology_report'), createRadiologyReport)
    .get(getRadiologyReportDetails)
    .put(CheckPermission('update:radiology_report'), updateRadiologyReport)



export default router;