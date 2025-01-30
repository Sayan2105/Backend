import { Router } from 'express'
import { createPayment, deletePayment, updatePayment, getPaymentDetails, getPaymenstList } from '../Controller/paymentController.js'

const router = Router()


router.post('/:caseId', createPayment)
router.get('/', getPaymenstList)
router.get('/:id', getPaymentDetails)
router.put('/:id', updatePayment)
router.delete('/:id', deletePayment)



export default router