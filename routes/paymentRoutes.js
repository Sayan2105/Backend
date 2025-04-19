import { Router } from 'express'
import { createPayment, deletePayment, updatePayment, getPaymenstList } from '../Controller/paymentController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()


router.post('/', CheckPermission('create:payments'), createPayment)
router.get('/', getPaymenstList)

router.route('/:id')
    .put(CheckPermission('update:payments'), updatePayment)
    .delete(CheckPermission('delete:payments'), deletePayment)



export default router