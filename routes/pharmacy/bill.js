import { Router } from 'express'

import { CheckPermission } from '../../middlewares/checkPermission.js'

import { createPharmacyBill, deletePharmacyBill, getPharmacyBillById, getPharmacyBills } from '../../Controller/pharmacy/bill.js'


const router = Router()



router.post('/', CheckPermission('create:Pharmacy Bill'), createPharmacyBill)
router.get('/', CheckPermission('view:Pharmacy Bill'), getPharmacyBills)
router.get('/:id', CheckPermission('view:Pharmacy Bill'), getPharmacyBillById)
router.delete('/:id', CheckPermission('delete:Pharmacy Bill'), deletePharmacyBill)





export default router