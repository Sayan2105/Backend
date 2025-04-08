import { Router } from "express";
import { createDoseInterval, deleteDoseInterval, getDoseIntervals } from '../../../Controller/setups/setupPharmacy.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:dose_interval'), createDoseInterval)
router.get('/', getDoseIntervals)
router.delete('/:id', CheckPermission('delete:dose_interval'), deleteDoseInterval)



export default router