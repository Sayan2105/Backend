import { Router } from "express";
import { createChargeCategory, updateCategory, deleteCategory, getChargeCategories, getChargeCtaegoryDetails } from '../../../Controller/setups/hospitalChargeController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:charge_category'), createChargeCategory)
router.put('/:id', CheckPermission('update:charge_category'), updateCategory)
router.delete('/:id', CheckPermission('delete:charge_category'), deleteCategory)
router.get('/:id', getChargeCtaegoryDetails)
router.get('/', getChargeCategories)


export default router