import { Router } from "express";
import { createDoseInterval, deleteDoseInterval, getDoseIntervals } from '../../../Controller/setups/setupPharmacy.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()


router.post('/', CheckPermission('create:Dose Interval'), createDoseInterval)
router.get('/', getDoseIntervals)
router.delete('/:id', CheckPermission('delete:Dose Interval'), deleteDoseInterval)



export default router