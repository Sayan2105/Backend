import { Router } from "express";
import { createOperationCategory, updateOperationCategory, deleteOperationCategory, getOperationCategories, getOperationCategoryDetails } from '../../../Controller/setups/operationController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:Operation Category'), createOperationCategory)
router.put('/:id', CheckPermission('update:Operation Category'), updateOperationCategory)
router.delete('/:id', CheckPermission('delete:Operation Category'), deleteOperationCategory)
router.get('/:id', getOperationCategoryDetails)
router.get('/', getOperationCategories)


export default router