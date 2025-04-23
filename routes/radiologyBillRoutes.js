import { Router } from "express";
import { createRadiologyBill, getRadiologyBillDetails, getRadiologyBills, getRadiologyBillItems, updateRadiologyBill, deleteRadiologyBill, createRadiologySampleCollection, getRadioSampleCollectionDetails, updateRadiologySampleCollection, createRadiologyReport, getRadiologyReportDetails, updateRadiologyReport } from "../Controller/radiologyBill.js";
import { CheckPermission } from "../middlewares/checkPermission.js";


const router = Router();

router.route('/')
    .post(CheckPermission('create:Radiology Bill'), createRadiologyBill)
    .get(CheckPermission('view:Radiology Bill'), getRadiologyBills)

router.route('/:id')
    .get(CheckPermission('view:Radiology Bill'), getRadiologyBillDetails)
    .put(CheckPermission('update:Radiology Bill'), updateRadiologyBill)
    .delete(CheckPermission('delete:Radiology Bill'), deleteRadiologyBill)

router.route('/items/:ipdId')
    .get(getRadiologyBillItems)

// Radiology Sample Collection

router.route('/sample-collection/:itemId')
    .post(CheckPermission('create:Sample Collection'), createRadiologySampleCollection)
    .get(getRadioSampleCollectionDetails)  // itemId is also unique
    .put(CheckPermission('update:Sample Collection'), updateRadiologySampleCollection)


// Radiology Report

router.route('/report/:itemId')
    .post(CheckPermission('create:Radiology Report'), createRadiologyReport)
    .get(getRadiologyReportDetails)
    .put(CheckPermission('update:Radiology Report'), updateRadiologyReport)



export default router;