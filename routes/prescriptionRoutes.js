import { Router } from 'express'
import { createPrescription, updatePrescription, getPrescriptionDetails, deletePrescription } from '../Controller/prescriptionController.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { ROLES } from '../utils/roles.js'

const router = Router()


router.post('/:opdId/:patientId', authorizedRole(ROLES.ADMIN_DOCTOR), createPrescription)
router.get('/:id', getPrescriptionDetails)
router.put('/:id', authorizedRole(ROLES.ADMIN_DOCTOR), updatePrescription)
router.delete('/:id', authorizedRole(ROLES.ADMIN_DOCTOR), deletePrescription)



export default router