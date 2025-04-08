import { Router } from "express";
import { createDoseDuration, deleteDoseDuration, getDoseDurations } from '../../../Controller/setups/setupPharmacy.js'
import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:dose_duration'), createDoseDuration)
router.get('/', getDoseDurations)
router.delete('/:id', CheckPermission('delete:dose_duration'), deleteDoseDuration)



export default router