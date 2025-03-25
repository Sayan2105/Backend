import { Router } from 'express'
import { createOpd, getOPDs, getOPDdetails, getPrintBillDetails, getTreatmentHistory } from '../Controller/opdCotroller.js'
import { CheckPermission } from '../middlewares/checkPermission.js'

const router = Router()

router.route('/')
    .post(createOpd)
    .get(CheckPermission('view:opd'), getOPDs)

router.get('/:id', CheckPermission('view:opd'), getOPDdetails)
router.get('/history/:patientId', getTreatmentHistory)

router.get('/printbill/:opdId', getPrintBillDetails)


export default router