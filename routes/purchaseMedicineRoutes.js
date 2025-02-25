import { Router } from 'express'
import { createMedicinePurcahse, getMedicinePurchaseDetails, getMedicinePurchases, updateMedicinePurcahse, deleteMedicinePurchase } from '../Controller/purchaseMedicineController.js'

const router = Router()


router.post('/', createMedicinePurcahse)
router.get('/:id', getMedicinePurchaseDetails)
router.get('/', getMedicinePurchases)
router.delete('/:id', deleteMedicinePurchase)



export default router
