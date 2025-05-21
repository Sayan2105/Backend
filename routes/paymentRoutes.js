import { Router } from 'express'
import { createPayment, deletePayment, updatePayment, getPaymenstList } from '../Controller/OPD&IPD Modules/payment.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()


router.post('/', CheckPermission('create:Payments'), createPayment)
router.get('/', getPaymenstList)

router.route('/:id')
    .put(CheckPermission('update:Payments'), updatePayment)
    .delete(CheckPermission('delete:Payments'), deletePayment)



export default router