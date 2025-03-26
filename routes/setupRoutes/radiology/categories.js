import { Router } from 'express';
import { createRadiologyCategory, getRadiologyCategories, deleteRadiologyCategory } from '../../../Controller/setups/radiology.js';

const router = Router();

router.route('/')
    .post(createRadiologyCategory)
    .get(getRadiologyCategories)

router.route('/:id')
    .delete(deleteRadiologyCategory)


    
export default router;