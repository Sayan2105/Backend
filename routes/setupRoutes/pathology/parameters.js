import express from 'express';
import { createPathologyParameter, deletePathologyParameter, getPathologyParameterDetails, getPathologyParameters, updatePathologyParameter } from '../../../Controller/setups/pathology.js';

const router = express.Router();

router.route('/')
    .post(createPathologyParameter)
    .get(getPathologyParameters)


router.route('/:id')
    .delete(deletePathologyParameter)
    .get(getPathologyParameterDetails)
    .put(updatePathologyParameter)



export default router;