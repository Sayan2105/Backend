import { Router } from "express";
import { createChargeType, updateChargeType, deleteChargeType, getChargeTypes, getChargeTypeDetails, updateChargeTypeModule } from '../../../Controller/setups/hospitalChargeController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()

router.post('/', CheckPermission('create:charge_type'), createChargeType)
router.put('/:id', CheckPermission('update:charge_type'), updateChargeType)
router.delete('/:id', CheckPermission('delete:charge_type'), deleteChargeType)
router.get('/', getChargeTypes)
router.get('/:id', getChargeTypeDetails)


router.put('/module/:id', updateChargeTypeModule)


export default router