import { Router } from 'express'
import { createRadiologyUnit, deleteRadiologyUnit, getRadiologyUnits } from '../../../Controller/setups/radiology.js'

const router = Router()

router.route('/')
    .post(createRadiologyUnit)
    .get(getRadiologyUnits)

router.route('/:id')

    .delete(deleteRadiologyUnit)


export default router