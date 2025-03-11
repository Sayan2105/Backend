import { Router } from 'express'
import { createOpd, getOPDs, getOPDdetails, getPrintBillDetails , getPatientOpds, getDoctorOpds} from '../Controller/opdCotroller.js'

const router = Router()


router.post('/', createOpd)
router.get('/', getOPDs)
router.get('/:id', getOPDdetails)
router.get('/printbill/:opdId' , getPrintBillDetails)
router.get('/patient/:patientId', getPatientOpds)
router.get('/doctor/:doctorId', getDoctorOpds)



export default router