import { Router } from 'express';
import { createPathologyCategory, deletePathologyCategory, getPathologyCategories } from '../../../Controller/setups/pathology.js';

import { CheckPermission } from '../../../middlewares/checkPermission.js';

const router = Router();

router.route('/')
    .post(CheckPermission('create:Pathology Category'), createPathologyCategory)
    .get(getPathologyCategories)

router.route('/:id')
    .delete(CheckPermission('delete:Pathology Category'), deletePathologyCategory)



export default router;