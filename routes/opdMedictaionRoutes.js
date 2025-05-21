import { Router } from 'express'
import { createMedication, getMedications, deleteMedication, getMedicationDetails, updateMedication } from '../Controller/OPD&IPD Modules/medication.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()


router.post('/', CheckPermission('create:Medication'), createMedication)
router.get('/', getMedications)

router.route('/:id')
    .delete(CheckPermission('delete:Medication'), deleteMedication)
    .get(getMedicationDetails)
    .put(CheckPermission('update:Medication'), updateMedication)


export default router