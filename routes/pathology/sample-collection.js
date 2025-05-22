import { Router } from "express";

import { createPathSampleCollection, deletePathSampleCollection, getPathSampleCollectionDetails, updatePathSampleCollection } from "../../Controller/pathology/sample-collection.js";
import { CheckPermission } from '../../middlewares/checkPermission.js'

const router = Router();


router.route('/:itemId')
    .post(CheckPermission('create:Sample Collection'), createPathSampleCollection)
    .get(getPathSampleCollectionDetails)  // itemId is also unique
    .put(CheckPermission('update:Sample Collection'), updatePathSampleCollection)
    .delete(CheckPermission('delete:Sample Collection'), deletePathSampleCollection)


export default router