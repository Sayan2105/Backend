import { Router } from 'express'
import { createPrescription, updatePrescription, getPrescriptionDetails, deletePrescription } from '../Controller/prescriptionController.js'

const router = Router()


router.post('/:opdId/:patientId', createPrescription)
router.get('/:id', getPrescriptionDetails)
router.put('/:id', updatePrescription)
router.delete('/:id', deletePrescription)



export default router