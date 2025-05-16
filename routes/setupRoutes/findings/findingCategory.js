import { Router } from "express";
import { getFindingCategories, createFindingCategory, getFindingCategoryDetails, updateFindingCategory, deleteFindingCategory } from '../../../Controller/setups/setupFindingController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:Finding Category'), createFindingCategory)
router.put('/:id', CheckPermission('update:Finding Category'), updateFindingCategory)
router.delete('/:id', CheckPermission('delete:Finding Category'), deleteFindingCategory)
router.get('/:id', getFindingCategoryDetails)
router.get('/', getFindingCategories)


export default router