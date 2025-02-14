import { Router } from "express";
import { createMedicineCategory, deleteMedicineCategory, getMedicineCategories } from '../../../Controller/setups/setupPharmacy.js'

const router = Router()


router.post('/', createMedicineCategory)
router.get('/', getMedicineCategories)
router.delete('/:id', deleteMedicineCategory)



export default router