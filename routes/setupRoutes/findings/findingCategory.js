import { Router } from "express";
import { getFindingCategories, createFindingCategory, getFindingCategoryDetails, updateFindingCategory, deleteFindingCategory } from '../../../Controller/setups/setupFindingController.js'

const router = Router()


router.post('/', createFindingCategory)
router.put('/:id', updateFindingCategory)
router.delete('/:id', deleteFindingCategory)
router.get('/:id', getFindingCategoryDetails)
router.get('/', getFindingCategories)


export default router