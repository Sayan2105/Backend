import { Router } from 'express'
import { createRadiologyUnit, deleteRadiologyUnit, getRadiologyUnits } from '../../../Controller/setups/radiology.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()

router.route('/')
    .post(CheckPermission('create:radiology_unit'), createRadiologyUnit)
    .get(getRadiologyUnits)

router.route('/:id')

    .delete(CheckPermission('delete:radiology_unit'), deleteRadiologyUnit)


export default router