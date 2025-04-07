import { Router } from 'express'
import { createPathologyUnit, getPathologyUnits, deletePathologyUnit } from '../../../Controller/setups/pathology.js'

const router = Router()

router.route('/')
    .post(createPathologyUnit)
    .get(getPathologyUnits)

router.route('/:id')
    .delete(deletePathologyUnit)

export default router

