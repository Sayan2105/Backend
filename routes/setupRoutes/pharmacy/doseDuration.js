import { Router } from "express";
import { createDoseDuration, deleteDoseDuration, getDoseDurations } from '../../../Controller/setups/setupPharmacy.js'
import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:Dose Duration'), createDoseDuration)
router.get('/', getDoseDurations)
router.delete('/:id', CheckPermission('delete:Dose Duration'), deleteDoseDuration)



export default router