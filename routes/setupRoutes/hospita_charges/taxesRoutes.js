import { Router } from 'express'

import { createTax, upadteTax, deleteTax, getTaxDetails, getTaxesList } from '../../../Controller/setups/hospitalChargeController.js'

const router = Router()


router.post('/', createTax)
router.put('/:id', upadteTax)
router.delete('/:id', deleteTax)
router.get('/:id', getTaxDetails)
router.get('/', getTaxDetails)


export default router