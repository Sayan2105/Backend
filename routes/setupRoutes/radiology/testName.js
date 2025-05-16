import { Router } from 'express';
import { createRadiologyTestName, deleteRadiologyTestName, getRadiologyTestNameDetails, getRadiologyTestNames, getRadioTestParameters, updateRadiologyTestName } from '../../../Controller/setups/radiology.js';

import { CheckPermission } from '../../../middlewares/checkPermission.js';

const router = Router();

router.route('/')
    .post(CheckPermission('create:Setup Radiology'), createRadiologyTestName)
    .get(getRadiologyTestNames)

router.route('/:id')
    .get(getRadiologyTestNameDetails)
    .put(CheckPermission('update:Setup Radiology'), updateRadiologyTestName)
    .delete(CheckPermission('delete:Setup Radiology'), deleteRadiologyTestName)


router.get('/parameters/:testId', getRadioTestParameters)


export default router;