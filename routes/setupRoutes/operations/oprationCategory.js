import { Router } from "express";
import { createOperationCategory, updateOperationCategory, deleteOperationCategory, getOperationCategories, getOperationCategoryDetails } from '../../../Controller/setups/operationController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:operation_category'), createOperationCategory)
router.put('/:id', CheckPermission('update:operation_category'), updateOperationCategory)
router.delete('/:id', CheckPermission('delete:operation_category'), deleteOperationCategory)
router.get('/:id', getOperationCategoryDetails)
router.get('/', getOperationCategories)


export default router