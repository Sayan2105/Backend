import { Router } from 'express';
import { createRadiologyTestName, deleteRadiologyTestName, getRadiologyTestNameDetails, getRadiologyTestNames, updateRadiologyTestName } from '../../../Controller/setups/radiology.js';

const router = Router();

router.route('/')
    .post(createRadiologyTestName)
    .get(getRadiologyTestNames)

router.route('/:id')
    .get(getRadiologyTestNameDetails)
    .put(updateRadiologyTestName)
    .delete(deleteRadiologyTestName)


export default router;