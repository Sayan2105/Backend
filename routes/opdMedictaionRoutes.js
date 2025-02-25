import { Router } from 'express'
import { createMedication, getMedications, deleteMedication, getMedicationDetails , updateMedication } from '../Controller/medicationCotroller.js'

const router = Router()

router.post('/:opdId', createMedication)
router.get('/', getMedications)
router.delete('/:id', deleteMedication)
router.get('/:id', getMedicationDetails)
router.put('/:id', updateMedication)



export default router