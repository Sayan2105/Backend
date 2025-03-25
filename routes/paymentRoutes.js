import { Router } from 'express'
import { createPayment, deletePayment, updatePayment, getPaymentDetails, getPaymenstList } from '../Controller/paymentController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()


router.post('/:opdId', CheckPermission('create:payments'), createPayment)
router.get('/', CheckPermission('view:payments'), getPaymenstList)

router.route('/:id')
    .get(CheckPermission('view:payments'), getPaymentDetails)
    .put(CheckPermission('update:payments'), updatePayment)
    .delete(CheckPermission('delete:payments'), deletePayment)



export default router