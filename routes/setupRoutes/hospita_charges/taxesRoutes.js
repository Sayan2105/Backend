import { Router } from 'express'

import { createTax, upadteTax, deleteTax, getTaxDetails, getTaxesList } from '../../../Controller/setups/hospitalChargeController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:Charge Tax'), createTax)
router.put('/:id', CheckPermission('update:Charge Tax'), upadteTax)
router.delete('/:id', CheckPermission('delete:Charge Tax'), deleteTax)
router.get('/:id', getTaxDetails)
router.get('/', getTaxesList)


export default router