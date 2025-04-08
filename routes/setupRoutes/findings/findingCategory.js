import { Router } from "express";
import { getFindingCategories, createFindingCategory, getFindingCategoryDetails, updateFindingCategory, deleteFindingCategory } from '../../../Controller/setups/setupFindingController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:finding_category'), createFindingCategory)
router.put('/:id', CheckPermission('update:finding_category'), updateFindingCategory)
router.delete('/:id', CheckPermission('delete:finding_category'), deleteFindingCategory)
router.get('/:id', getFindingCategoryDetails)
router.get('/', getFindingCategories)


export default router