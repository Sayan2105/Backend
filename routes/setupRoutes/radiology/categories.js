import { Router } from 'express';
import { createRadiologyCategory, getRadiologyCategories, deleteRadiologyCategory } from '../../../Controller/setups/radiology.js';

import { CheckPermission } from '../../../middlewares/checkPermission.js';

const router = Router();

router.route('/')
    .post(CheckPermission('create:radiology_category'), createRadiologyCategory)
    .get(getRadiologyCategories)

router.route('/:id')
    .delete(CheckPermission('delete:radiology_category'), deleteRadiologyCategory)



export default router;