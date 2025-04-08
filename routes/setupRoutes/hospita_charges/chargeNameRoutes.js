import { Router } from "express";

import { createChargeName, deleteChargeName, getChargeNameDetails, getChargeNames, updateChargeName } from '../../../Controller/setups/hospitalChargeController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()

router.post('/', CheckPermission('create:setup_Hospital_Charges'), createChargeName)
router.get('/', getChargeNames)
router.get('/:id', getChargeNameDetails)
router.put('/:id', CheckPermission('update:setup_Hospital_Charges'), updateChargeName)
router.delete('/:id', CheckPermission('delete:setup_Hospital_Charges'), deleteChargeName)



export default router