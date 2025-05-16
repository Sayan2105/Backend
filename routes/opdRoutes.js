import { Router } from 'express'
import { createOpd, getOPDs, getOPDdetails, getPrintBillDetails, getTreatmentHistory } from '../Controller/opdCotroller.js'
import { CheckPermission } from '../middlewares/checkPermission.js'

const router = Router()

router.route('/')
    .post(createOpd)
    .get(CheckPermission('view:Opd'), getOPDs)

router.get('/:id', CheckPermission('view:Opd'), getOPDdetails)
router.get('/t/history', getTreatmentHistory)

router.get('/printbill/:opdId', getPrintBillDetails)


export default router