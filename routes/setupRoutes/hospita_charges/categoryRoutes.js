import { Router } from "express";
import { createChargeCategory, updateCategory, deleteCategory, getChargeCategories, getChargeCtaegoryDetails } from '../../../Controller/setups/hospitalChargeController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:Charge Category'), createChargeCategory)
router.put('/:id', CheckPermission('update:Charge Category'), updateCategory)
router.delete('/:id', CheckPermission('delete:Charge Category'), deleteCategory)
router.get('/:id', getChargeCtaegoryDetails)
router.get('/', getChargeCategories)


export default router