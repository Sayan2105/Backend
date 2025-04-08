import { Router } from "express";
import { createMedicineCompany, deleteMedicineCompany, getMedicineCompanies } from '../../../Controller/setups/setupPharmacy.js'
import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:medicine_company'), createMedicineCompany)
router.get('/', getMedicineCompanies)
router.delete('/:id', CheckPermission('delete:medicine_company'), deleteMedicineCompany)



export default router