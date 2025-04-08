import { Router } from "express";
import { createMedicineUnit, deleteMedicineUnit, getMedicineUnits } from '../../../Controller/setups/setupPharmacy.js'
import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:medicine_unit'), createMedicineUnit)
router.get('/', getMedicineUnits)
router.delete('/:id', CheckPermission('delete:medicine_unit'), deleteMedicineUnit)



export default router