import { Router } from 'express'
import { createMedicinePurcahse, getMedicinePurchaseDetails, getMedicinePurchases, updateMedicinePurcahse, deleteMedicinePurchase } from '../Controller/purchaseMedicineController.js'


const router = Router()



// Common routes
router.route('/')
    .post(createMedicinePurcahse)
    .get(getMedicinePurchases);

    
router.route('/:id')
    .get(getMedicinePurchaseDetails)
    .delete(deleteMedicinePurchase)
    .put(updateMedicinePurcahse)


export default router
