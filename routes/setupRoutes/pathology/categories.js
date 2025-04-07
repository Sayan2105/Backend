import { Router } from 'express';
import { createPathologyCategory, deletePathologyCategory, getPathologyCategories } from '../../../Controller/setups/pathology.js';

const router = Router();

router.route('/')
    .post(createPathologyCategory)
    .get(getPathologyCategories)

router.route('/:id')
    .delete(deletePathologyCategory)



export default router;