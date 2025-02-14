import { Router } from "express";
import { createMedicineGroup, deleteMedicineGroup, getMedicineGroups } from '../../../Controller/setups/setupPharmacy.js'

const router = Router()


router.post('/', createMedicineGroup)
router.get('/', getMedicineGroups)
router.delete('/:id', deleteMedicineGroup)



export default router