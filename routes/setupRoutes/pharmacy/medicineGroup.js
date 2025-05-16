import { Router } from "express";
import { createMedicineGroup, deleteMedicineGroup, getMedicineGroups } from '../../../Controller/setups/setupPharmacy.js'
import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:Medicine Group'), createMedicineGroup)
router.get('/', getMedicineGroups)
router.delete('/:id', CheckPermission('delete:Medicine Group'), deleteMedicineGroup)



export default router