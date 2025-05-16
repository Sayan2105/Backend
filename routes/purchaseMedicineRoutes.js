import { Router } from 'express'
import { createMedicinePurcahse, getMedicinePurchaseDetails, getMedicinePurchases, updateMedicinePurcahse, deleteMedicinePurchase } from '../Controller/purchaseMedicineController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()



// Common routes
router.route('/')
    .post(CheckPermission('create:Purchase Medicine'), createMedicinePurcahse)
    .get(getMedicinePurchases);


router.route('/:id')
    .get(CheckPermission('view:Purchase Medicine'), getMedicinePurchaseDetails)
    .delete(CheckPermission('delete:Purchase Medicine'), deleteMedicinePurchase)
    .put(CheckPermission('update:Purchase Medicine'), updateMedicinePurcahse)


export default router
