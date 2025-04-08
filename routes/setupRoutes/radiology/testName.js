import { Router } from 'express';
import { createRadiologyTestName, deleteRadiologyTestName, getRadiologyTestNameDetails, getRadiologyTestNames, getRadioTestParameters, updateRadiologyTestName } from '../../../Controller/setups/radiology.js';

import { CheckPermission } from '../../../middlewares/checkPermission.js';

const router = Router();

router.route('/')
    .post(CheckPermission('create:setupRadiology'), createRadiologyTestName)
    .get(getRadiologyTestNames)

router.route('/:id')
    .get(CheckPermission('view:setupRadiology'), getRadiologyTestNameDetails)
    .put(CheckPermission('update:setupRadiology'), updateRadiologyTestName)
    .delete(CheckPermission('delete:setupRadiology'), deleteRadiologyTestName)


router.get('/parameters/:testId', getRadioTestParameters)


export default router;