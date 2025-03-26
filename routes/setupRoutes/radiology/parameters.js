import express from 'express';
import { createRadiologyParameter, deleteRadiologyParameter, getRadiologyParameterDetails, getRadiologyParameters, updateRadiologyParameter } from '../../../Controller/setups/radiology.js';

const router = express.Router();

router.route('/')
    .post(createRadiologyParameter)
    .get(getRadiologyParameters)

    
router.route('/:id')
    .delete(deleteRadiologyParameter)
    .get(getRadiologyParameterDetails)
    .put(updateRadiologyParameter)



export default router;