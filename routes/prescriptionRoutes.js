import { Router } from 'express'
import { createPrescription, updatePrescription, getPrescriptionDetails, deletePrescription } from '../Controller/prescriptionController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()


router.post('/:opdId/:patientId', CheckPermission('create:prescription'), createPrescription)

router.route('/:id')
    .get(CheckPermission('view:prescription'), getPrescriptionDetails)
    .put(CheckPermission('update:prescription'), updatePrescription)
    .delete(CheckPermission('delete:prescription'), deletePrescription)

    
export default router