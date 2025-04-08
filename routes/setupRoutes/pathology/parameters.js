import express from 'express';
import { createPathologyParameter, deletePathologyParameter, getPathologyParameterDetails, getPathologyParameters, updatePathologyParameter } from '../../../Controller/setups/pathology.js';

import { CheckPermission } from '../../../middlewares/checkPermission.js';

const router = express.Router();

router.route('/')
    .post(CheckPermission('create:pathology_parameter'), createPathologyParameter)
    .get(getPathologyParameters)


router.route('/:id')
    .delete(CheckPermission('delete:pathology_parameter'), deletePathologyParameter)
    .get(getPathologyParameterDetails)
    .put(CheckPermission('update:pathology_parameter'), updatePathologyParameter)



export default router;