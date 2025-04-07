import { Router } from 'express';
import { createRadiologyTestName, deleteRadiologyTestName, getRadiologyTestNameDetails, getRadiologyTestNames, getRadioTestParameters, updateRadiologyTestName } from '../../../Controller/setups/radiology.js';

const router = Router();

router.route('/')
    .post(createRadiologyTestName)
    .get(getRadiologyTestNames)

router.route('/:id')
    .get(getRadiologyTestNameDetails)
    .put(updateRadiologyTestName)
    .delete(deleteRadiologyTestName)


router.get('/parameters/:testId', getRadioTestParameters)


export default router;