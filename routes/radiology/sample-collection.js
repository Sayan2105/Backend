import { Router } from "express";

import { CheckPermission } from '../../middlewares/checkPermission.js'

import { createRadiologySampleCollection, deleteRadioSampleCollection, getRadioSampleCollectionDetails, updateRadiologySampleCollection } from "../../Controller/radiology/sample-collection.js";


const router = Router();


router.route('/:itemId')
    .post(CheckPermission('create:Sample Collection'), createRadiologySampleCollection)
    .get(getRadioSampleCollectionDetails)  // itemId is also unique
    .put(CheckPermission('update:Sample Collection'), updateRadiologySampleCollection)
    .delete(CheckPermission('delete:Sample Collection'), deleteRadioSampleCollection)



export default router;