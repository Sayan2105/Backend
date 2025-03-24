import { Router } from 'express'
import { createOpd, getOPDs, getOPDdetails, getPrintBillDetails, getTreatmentHistory } from '../Controller/opdCotroller.js'


const router = Router()

router.route('/')
    .post(createOpd)
    .get(getOPDs)

router.get('/:id', getOPDdetails)
router.get('/history/:patientId', getTreatmentHistory)

router.get('/printbill/:opdId', getPrintBillDetails)


export default router