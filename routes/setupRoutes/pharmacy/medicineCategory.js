import { Router } from "express";
import { createMedicineCategory, deleteMedicineCategory, getMedicineCategories } from '../../../Controller/setups/setupPharmacy.js'
import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:Medicine Category'), createMedicineCategory)
router.get('/', getMedicineCategories)
router.delete('/:id', CheckPermission('delete:Medicine Category'), deleteMedicineCategory)



export default router