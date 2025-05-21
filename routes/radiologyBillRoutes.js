import { Router } from "express";

import { createRadiologyBill, getRadiologyBillDetails, getRadiologyBills, getRadiologyBillItems, updateRadiologyBill, deleteRadiologyBill } from "../Controller/radiology/bill.js";

import { createRadiologyReport, getRadiologyReportDetails, updateRadiologyReport, deleteRadiologyReport } from "../Controller/radiology/report.js";

import { createRadiologySampleCollection, deleteRadioSampleCollection, getRadioSampleCollectionDetails, updateRadiologySampleCollection } from "../Controller/radiology/sample-collection.js";


import { CheckPermission } from "../middlewares/checkPermission.js";


const router = Router();


router.route('/')
    .post(CheckPermission('create:Radiology Bill'), createRadiologyBill)
    .get(CheckPermission('view:Radiology Bill'), getRadiologyBills)

router.route('/:id')
    .get(CheckPermission('view:Radiology Bill'), getRadiologyBillDetails)
    .put(CheckPermission('update:Radiology Bill'), updateRadiologyBill)
    .delete(CheckPermission('delete:Radiology Bill'), deleteRadiologyBill)


// it is for opd or ipd lab investigations page
router.route('/items/:moduleId')
    .get(getRadiologyBillItems)

// Radiology Sample Collection

router.route('/sample-collection/:itemId')
    .post(CheckPermission('create:Sample Collection'), createRadiologySampleCollection)
    .get(getRadioSampleCollectionDetails)  // itemId is also unique
    .put(CheckPermission('update:Sample Collection'), updateRadiologySampleCollection)
    .delete(CheckPermission('delete:Sample Collection'), deleteRadioSampleCollection)


// Radiology Report

router.route('/report/:itemId')
    .post(CheckPermission('create:Radiology Report'), createRadiologyReport)
    .get(getRadiologyReportDetails)
    .put(CheckPermission('update:Radiology Report'), updateRadiologyReport)
    .delete(CheckPermission('delete:Radiology Report'), deleteRadiologyReport)



export default router;