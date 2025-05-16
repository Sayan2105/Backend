import { Router } from 'express'
import { createPathologyUnit, getPathologyUnits, deletePathologyUnit } from '../../../Controller/setups/pathology.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()

router.route('/')
    .post(CheckPermission('create:Pathology Unit'), createPathologyUnit)
    .get(getPathologyUnits)

router.route('/:id')
    .delete(CheckPermission('delete:Pathology Unit'), deletePathologyUnit)

export default router

