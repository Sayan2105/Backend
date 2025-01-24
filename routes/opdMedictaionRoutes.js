import { Router } from 'express'
import { createMedication, getMedications, deleteMedication } from '../Controller/medicationCotroller.js'

const router = Router()

router.post('/:caseId', createMedication)
router.get('/', getMedications)
router.delete('/:id', deleteMedication)



export default router