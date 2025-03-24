import { Router } from 'express'
import { createPrescription, updatePrescription, getPrescriptionDetails, deletePrescription } from '../Controller/prescriptionController.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { ROLES } from '../utils/roles.js'

const router = Router()


router.post('/:opdId/:patientId', createPrescription)

router.route('/:id')
    .get(getPrescriptionDetails)
    .put(updatePrescription)
    .delete(deletePrescription)



export default router