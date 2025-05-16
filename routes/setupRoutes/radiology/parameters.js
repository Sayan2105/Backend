import express from 'express';
import { createRadiologyParameter, deleteRadiologyParameter, getRadiologyParameterDetails, getRadiologyParameters, updateRadiologyParameter } from '../../../Controller/setups/radiology.js';

import { CheckPermission } from '../../../middlewares/checkPermission.js';

const router = express.Router();

router.route('/')
    .post(CheckPermission('create:Radiology Parameter'), createRadiologyParameter)
    .get(getRadiologyParameters)


router.route('/:id')
    .delete(CheckPermission('delete:Radiology Parameter'), deleteRadiologyParameter)
    .get(getRadiologyParameterDetails)
    .put(CheckPermission('update:Radiology Parameter'), updateRadiologyParameter)



export default router;