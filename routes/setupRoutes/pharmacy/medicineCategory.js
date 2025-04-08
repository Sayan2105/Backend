import { Router } from "express";
import { createMedicineCategory, deleteMedicineCategory, getMedicineCategories } from '../../../Controller/setups/setupPharmacy.js'
import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:medicine_category'), createMedicineCategory)
router.get('/', getMedicineCategories)
router.delete('/:id', CheckPermission('delete:medicine_category'), deleteMedicineCategory)



export default router