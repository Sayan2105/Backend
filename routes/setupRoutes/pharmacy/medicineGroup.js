import { Router } from "express";
import { createMedicineGroup, deleteMedicineGroup, getMedicineGroups } from '../../../Controller/setups/setupPharmacy.js'
import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:medicine_group'), createMedicineGroup)
router.get('/', getMedicineGroups)
router.delete('/:id', CheckPermission('delete:medicine_group'), deleteMedicineGroup)



export default router