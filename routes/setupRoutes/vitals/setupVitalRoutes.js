import { Router } from "express";
import { createSetupVital, deleteSetupVital, updateSetupVital, getSetupVitalDetails, getSetupVitals } from '../../../Controller/setups/setupVitalController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:setupVital'), createSetupVital)
router.get('/', getSetupVitals)
router.delete('/:id', CheckPermission('delete:setupVital'), deleteSetupVital)
router.put('/:id', CheckPermission('update:setupVital'), updateSetupVital)
router.get('/:id', getSetupVitalDetails)



export default router