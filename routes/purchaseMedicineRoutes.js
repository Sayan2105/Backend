import { Router } from 'express'
import { createMedicinePurcahse, getMedicinePurchaseDetails, getMedicinePurchases, updateMedicinePurcahse, deleteMedicinePurchase } from '../Controller/purchaseMedicineController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()



// Common routes
router.route('/')
    .post(CheckPermission('create:purchase_medicine'), createMedicinePurcahse)
    .get(CheckPermission('view:purchase_medicine'), getMedicinePurchases);


router.route('/:id')
    .get(CheckPermission('view:purchase_medicine'), getMedicinePurchaseDetails)
    .delete(CheckPermission('delete:purchase_medicine'), deleteMedicinePurchase)
    .put(CheckPermission('update:purchase_medicine'), updateMedicinePurcahse)


export default router
