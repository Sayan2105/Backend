import { Router } from 'express'
import { createPayment, deletePayment, updatePayment, getPaymentDetails, getPaymenstList } from '../Controller/paymentController.js'

const router = Router()


router.post('/:opdId', createPayment)
router.get('/', getPaymenstList)

router.route('/:id')
    .get(getPaymentDetails)
    .put(updatePayment)
    .delete(deletePayment)



export default router