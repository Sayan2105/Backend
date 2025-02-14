import { Router } from "express";
import { createOperationCategory, updateOperationCategory, deleteOperationCategory, getOperationCategories, getOperationCategoryDetails } from '../../../Controller/setups/operationController.js'

const router = Router()


router.post('/', createOperationCategory)
router.put('/:id', updateOperationCategory)
router.delete('/:id', deleteOperationCategory)
router.get('/:id', getOperationCategoryDetails)
router.get('/', getOperationCategories)


export default router