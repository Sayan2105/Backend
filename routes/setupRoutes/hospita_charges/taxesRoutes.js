import { Router } from 'express'

import { createTax, upadteTax, deleteTax, getTaxDetails, getTaxesList } from '../../../Controller/setups/hospitalChargeController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:charge_tax'), createTax)
router.put('/:id', CheckPermission('update:charge_tax'), upadteTax)
router.delete('/:id', CheckPermission('delete:charge_tax'), deleteTax)
router.get('/:id', getTaxDetails)
router.get('/', getTaxesList)


export default router