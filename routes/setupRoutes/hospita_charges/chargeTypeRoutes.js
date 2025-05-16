import { Router } from "express";
import { createChargeType, updateChargeType, deleteChargeType, getChargeTypes, getChargeTypeDetails, updateChargeTypeModule } from '../../../Controller/setups/hospitalChargeController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()

router.post('/', CheckPermission('create:Charge Type'), createChargeType)
router.put('/:id', CheckPermission('update:Charge Type'), updateChargeType)
router.delete('/:id', CheckPermission('delete:Charge Type'), deleteChargeType)
router.get('/', getChargeTypes)
router.get('/:id', getChargeTypeDetails)


router.put('/module/:id', CheckPermission('create:Charge Type'), updateChargeTypeModule)


export default router