import { Router } from 'express'
import { createMedicinePurcahse, getMedicinePurchaseDetails, getMedicinePurchases, updateMedicinePurcahse, deleteMedicinePurchase } from '../Controller/purchaseMedicineController.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { ROLES } from '../utils/roles.js'


const router = Router()


// Apply to most routes
router.use(authorizedRole(ROLES.ADMIN_PHAR));

// Common routes
router.route('/')
    .post(createMedicinePurcahse)
    .get(getMedicinePurchases);

    
router.route('/:id')
    .get(getMedicinePurchaseDetails)
    .delete(deleteMedicinePurchase)
    .put(updateMedicinePurcahse)




export default router
