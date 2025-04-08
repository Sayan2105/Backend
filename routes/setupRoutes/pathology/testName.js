import { Router } from 'express';
import { createPathylogyTestName, deletePathylogyTestName, getPathTestParameters, getPathylogyTestNameDetails, getPathylogyTestNames, updatePathylogyTestName } from '../../../Controller/setups/pathology.js';

import { CheckPermission } from '../../../middlewares/checkPermission.js';

const router = Router();

router.route('/')
    .post(CheckPermission('create:setupPathology'), createPathylogyTestName)
    .get(getPathylogyTestNames)

router.route('/:id')
    .get(getPathylogyTestNameDetails)
    .put(CheckPermission('update:setupPathology'), updatePathylogyTestName)
    .delete(CheckPermission('delete:setupPathology'), deletePathylogyTestName)


router.get('/parameters/:testId', getPathTestParameters)


export default router;