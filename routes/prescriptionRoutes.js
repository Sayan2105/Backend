import { Router } from 'express'
import { createPrescription, updatePrescription, getPrescriptionDetails, deletePrescription, getPrescriptions } from '../Controller/OPD&IPD Modules/prescription.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()


router.route('/')
    .post(CheckPermission('create:Prescription'), createPrescription)
    .get(getPrescriptions)


router.route('/:id')
    .get(CheckPermission('view:Prescription'), getPrescriptionDetails)
    .put(CheckPermission('update:Prescription'), updatePrescription)
    .delete(CheckPermission('delete:Prescription'), deletePrescription)


export default router