import { Router } from "express";
import { createSetupVital, deleteSetupVital, updateSetupVital, getSetupVitalDetails, getSetupVitals } from '../../../Controller/setups/setupVitalController.js'

const router = Router()


router.post('/', createSetupVital)
router.get('/', getSetupVitals)
router.delete('/:id', deleteSetupVital)
router.put('/:id', updateSetupVital)
router.get('/:id', getSetupVitalDetails)



export default router