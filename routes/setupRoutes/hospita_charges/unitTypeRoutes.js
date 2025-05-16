import { Router } from 'express'
import { createChargeUnit, updateUnit, getChargeUnits, deleteUnit, getChargeUnitDEtails } from '../../../Controller/setups/hospitalChargeController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:Charge Unit'), createChargeUnit)
router.put('/:id', CheckPermission('update:Charge Unit'), updateUnit)
router.delete('/:id', CheckPermission('delete:Charge Unit'), deleteUnit)
router.get('/', getChargeUnits)
router.get('/:id', getChargeUnitDEtails)



export default router