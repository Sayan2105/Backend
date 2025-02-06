import { Router } from "express";
import { createChargeCategory, updateCategory, deleteCategory, getChargeCategories, getChargeCtaegoryDetails } from '../../../Controller/setups/hospitalChargeController.js'

const router = Router()


router.post('/', createChargeCategory)
router.put('/:id', updateCategory)
router.delete('/:id', deleteCategory)
router.get('/:id', getChargeCtaegoryDetails)
router.get('/', getChargeCategories)


export default router