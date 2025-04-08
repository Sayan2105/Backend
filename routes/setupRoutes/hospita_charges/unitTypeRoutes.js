import { Router } from 'express'
import { createChargeUnit, updateUnit, getChargeUnits, deleteUnit, getChargeUnitDEtails } from '../../../Controller/setups/hospitalChargeController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:charge_unit'), createChargeUnit)
router.put('/:id', CheckPermission('update:charge_unit'), updateUnit)
router.delete('/:id', CheckPermission('delete:charge_unit'), deleteUnit)
router.get('/', getChargeUnits)
router.get('/:id', getChargeUnitDEtails)



export default router