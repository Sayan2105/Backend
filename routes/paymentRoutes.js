import { Router } from 'express'
import { createPayment, deletePayment, updatePayment, getPaymentDetails, getPaymenstList } from '../Controller/paymentController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()


router.post('/:opdId', CheckPermission('create:payments'), createPayment)
router.get('/', getPaymenstList)

router.route('/:id')
    .get(getPaymentDetails)
    .put(CheckPermission('update:payments'), updatePayment)
    .delete(CheckPermission('delete:payments'), deletePayment)



export default router