import { Router } from "express";
import { createMedicineCompany, deleteMedicineCompany, getMedicineCompanies } from '../../../Controller/setups/setupPharmacy.js'
import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:Medicine Company'), createMedicineCompany)
router.get('/', getMedicineCompanies)
router.delete('/:id', CheckPermission('delete:Medicine Company'), deleteMedicineCompany)



export default router