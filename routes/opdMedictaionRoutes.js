import { Router } from 'express'
import { createMedication, getMedications, deleteMedication, getMedicationDetails, updateMedication } from '../Controller/medicationCotroller.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { ROLES } from '../utils/roles.js'

const router = Router()

router.post('/:opdId', createMedication)
router.get('/', getMedications)

router.route('/:id')
    .delete(deleteMedication)
    .get(getMedicationDetails)
    .put(updateMedication)

export default router