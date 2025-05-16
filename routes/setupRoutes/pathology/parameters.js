import express from 'express';
import { createPathologyParameter, deletePathologyParameter, getPathologyParameterDetails, getPathologyParameters, updatePathologyParameter } from '../../../Controller/setups/pathology.js';

import { CheckPermission } from '../../../middlewares/checkPermission.js';

const router = express.Router();

router.route('/')
    .post(CheckPermission('create:Pathology Parameter'), createPathologyParameter)
    .get(getPathologyParameters)


router.route('/:id')
    .delete(CheckPermission('delete:Pathology Parameter'), deletePathologyParameter)
    .get(getPathologyParameterDetails)
    .put(CheckPermission('update:Pathology Parameter'), updatePathologyParameter)



export default router;