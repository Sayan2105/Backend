import { Router } from "express";
import { createMedicineCompany, deleteMedicineCompany, getMedicineCompanies } from '../../../Controller/setups/setupPharmacy.js'

const router = Router()


router.post('/', createMedicineCompany)
router.get('/', getMedicineCompanies)
router.delete('/:id', deleteMedicineCompany)



export default router