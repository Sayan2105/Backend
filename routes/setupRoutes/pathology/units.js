import { Router } from 'express'
import { createPathologyUnit, getPathologyUnits, deletePathologyUnit } from '../../../Controller/setups/pathology.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()

router.route('/')
    .post(CheckPermission('create:pathology_unit'), createPathologyUnit)
    .get(getPathologyUnits)

router.route('/:id')
    .delete(CheckPermission('delete:pathology_unit'), deletePathologyUnit)

export default router

