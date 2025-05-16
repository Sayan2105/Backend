import { Router } from 'express';
import { createRadiologyCategory, getRadiologyCategories, deleteRadiologyCategory } from '../../../Controller/setups/radiology.js';

import { CheckPermission } from '../../../middlewares/checkPermission.js';

const router = Router();

router.route('/')
    .post(CheckPermission('create:Radiology Category'), createRadiologyCategory)
    .get(getRadiologyCategories)

router.route('/:id')
    .delete(CheckPermission('delete:Radiology Category'), deleteRadiologyCategory)



export default router;