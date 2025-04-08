import express from 'express';
import { createRadiologyParameter, deleteRadiologyParameter, getRadiologyParameterDetails, getRadiologyParameters, updateRadiologyParameter } from '../../../Controller/setups/radiology.js';

import { CheckPermission } from '../../../middlewares/checkPermission.js';

const router = express.Router();

router.route('/')
    .post(CheckPermission('create:radiology_parameter'), createRadiologyParameter)
    .get(getRadiologyParameters)


router.route('/:id')
    .delete(CheckPermission('delete:radiology_parameter'), deleteRadiologyParameter)
    .get(CheckPermission('view:radiology_parameter'), getRadiologyParameterDetails)
    .put(CheckPermission('update:radiology_parameter'), updateRadiologyParameter)



export default router;