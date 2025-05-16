import { Router } from "express";
import { createSetupVital, deleteSetupVital, updateSetupVital, getSetupVitalDetails, getSetupVitals } from '../../../Controller/setups/setupVitalController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:Setup Vital'), createSetupVital)
router.get('/', getSetupVitals)
router.delete('/:id', CheckPermission('delete:Setup Vital'), deleteSetupVital)
router.put('/:id', CheckPermission('update:Setup Vital'), updateSetupVital)
router.get('/:id', getSetupVitalDetails)



export default router