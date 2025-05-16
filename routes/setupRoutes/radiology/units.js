import { Router } from 'express'
import { createRadiologyUnit, deleteRadiologyUnit, getRadiologyUnits } from '../../../Controller/setups/radiology.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()

router.route('/')
    .post(CheckPermission('create:Radiology Unit'), createRadiologyUnit)
    .get(getRadiologyUnits)

router.route('/:id')

    .delete(CheckPermission('delete:Radiology Unit'), deleteRadiologyUnit)


export default router