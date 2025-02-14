import { Router } from "express";
import { createMedicineUnit, deleteMedicineUnit, getMedicineUnits } from '../../../Controller/setups/setupPharmacy.js'

const router = Router()


router.post('/', createMedicineUnit)
router.get('/', getMedicineUnits)
router.delete('/:id', deleteMedicineUnit)



export default router