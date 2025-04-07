import { Router } from "express";
import { createRadiologyBill, getRadiologyBillDetails, getRadiologyBills, updateRadiologyBill, deleteRadiologyBill, createRadiologySampleCollection, getRadioSampleCollectionDetails, updateRadiologySampleCollection, createRadiologyReport, getRadiologyReportDetails, updateRadiologyReport } from "../Controller/radiologyBill.js";
import { CheckPermission } from "../middlewares/checkPermission.js";


const router = Router();

router.route('/')
    .post(CheckPermission('create:radiology_bill'), createRadiologyBill)
    .get(CheckPermission('view:radiology_bill'), getRadiologyBills)

router.route('/:id')
    .get(CheckPermission('view:radiology_bill'), getRadiologyBillDetails)
    .put(CheckPermission('update:radiology_bill'), updateRadiologyBill)
    .delete(CheckPermission('delete:radiology_bill'), deleteRadiologyBill)


// Radiology Sample Collection

router.route('/sample-collection/:itemId')
    .post(createRadiologySampleCollection)
    .get(getRadioSampleCollectionDetails)  // itemId is also unique
    .put(updateRadiologySampleCollection)


// Radiology Report

router.route('/report/:itemId')
    .post(createRadiologyReport)
    .get(getRadiologyReportDetails)
    .put(updateRadiologyReport)



export default router;