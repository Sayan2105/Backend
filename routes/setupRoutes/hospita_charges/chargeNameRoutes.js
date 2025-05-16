import { Router } from "express";

import { createChargeName, deleteChargeName, getChargeNameDetails, getChargeNames, updateChargeName } from '../../../Controller/setups/hospitalChargeController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()

router.post('/', CheckPermission('create:Setup Hospital Charges'), createChargeName)
router.get('/', getChargeNames)
router.get('/:id', getChargeNameDetails)
router.put('/:id', CheckPermission('update:Setup Hospital Charges'), updateChargeName)
router.delete('/:id', CheckPermission('delete:Setup Hospital Charges'), deleteChargeName)



export default router