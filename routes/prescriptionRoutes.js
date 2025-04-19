import { Router } from 'express'
import { createPrescription, updatePrescription, getPrescriptionDetails, deletePrescription , getPrescriptions } from '../Controller/prescriptionController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()


router.route('/')
    .post(CheckPermission('create:prescription'), createPrescription)
    .get(getPrescriptions)


router.route('/:id')
    .get(CheckPermission('view:prescription'), getPrescriptionDetails)
    .put(CheckPermission('update:prescription'), updatePrescription)
    .delete(CheckPermission('delete:prescription'), deletePrescription)


export default router