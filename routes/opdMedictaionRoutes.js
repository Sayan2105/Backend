import { Router } from 'express'
import { createMedication, getMedications, deleteMedication, getMedicationDetails, updateMedication } from '../Controller/medicationCotroller.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()

router.post('/:opdId', CheckPermission('create:medication'), createMedication)
router.get('/', CheckPermission('view:medication'), getMedications)

router.route('/:id')
    .delete(CheckPermission('delete:medication'), deleteMedication)
    .get(getMedicationDetails)
    .put(CheckPermission('update:medication'), updateMedication)

export default router