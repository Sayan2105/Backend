import { Router } from 'express'
import { createPayment, deletePayment, updatePayment, getPaymentDetails, getPaymenstList } from '../Controller/paymentController.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { ROLES } from '../utils/roles.js'

const router = Router()


router.post('/:opdId', authorizedRole(ROLES.ADMIN_RECEPTIONIST), createPayment)
router.get('/', authorizedRole([...ROLES.ADMIN_RECEPTIONIST, 'patient']), getPaymenstList)
router.get('/:id', authorizedRole([...ROLES.ADMIN_RECEPTIONIST]), getPaymentDetails)
router.put('/:id', authorizedRole(ROLES.ADMIN_RECEPTIONIST), updatePayment)
router.delete('/:id', authorizedRole(ROLES.ADMIN_RECEPTIONIST), deletePayment)



export default router