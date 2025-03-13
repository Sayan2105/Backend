import { Router } from 'express'
import { createMedication, getMedications, deleteMedication, getMedicationDetails, updateMedication } from '../Controller/medicationCotroller.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { ROLES } from '../utils/roles.js'

const router = Router()

router.post('/:opdId', authorizedRole(ROLES.ADMIN_DOCTOR), createMedication)
router.get('/', authorizedRole([...ROLES.ADMIN_DOC_RECEP, 'patient']), getMedications)
router.delete('/:id', authorizedRole(ROLES.ADMIN_DOCTOR), deleteMedication)
router.get('/:id', authorizedRole(ROLES.ADMIN_DOCTOR), getMedicationDetails)
router.put('/:id', authorizedRole(ROLES.ADMIN_DOCTOR), updateMedication)



export default router