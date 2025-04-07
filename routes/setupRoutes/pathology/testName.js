import { Router } from 'express';
import { createPathylogyTestName, deletePathylogyTestName, getPathTestParameters, getPathylogyTestNameDetails, getPathylogyTestNames, updatePathylogyTestName } from '../../../Controller/setups/pathology.js';

const router = Router();

router.route('/')
    .post(createPathylogyTestName)
    .get(getPathylogyTestNames)

router.route('/:id')
    .get(getPathylogyTestNameDetails)
    .put(updatePathylogyTestName)
    .delete(deletePathylogyTestName)


router.get('/parameters/:testId', getPathTestParameters)


export default router;