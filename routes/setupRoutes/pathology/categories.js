import { Router } from 'express';
import { createPathologyCategory, deletePathologyCategory, getPathologyCategories } from '../../../Controller/setups/pathology.js';

import { CheckPermission } from '../../../middlewares/checkPermission.js';

const router = Router();

router.route('/')
    .post(CheckPermission('create:pathology_category'), createPathologyCategory)
    .get(getPathologyCategories)

router.route('/:id')
    .delete(CheckPermission('delete:pathology_category'), deletePathologyCategory)



export default router;