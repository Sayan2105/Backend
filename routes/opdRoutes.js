import { Router } from 'express'
import { createOpd, getOPDs, getOPDdetails , getOPDsBYpatient, getPrintBillDetails} from '../Controller/opdCotroller.js'

const router = Router()


router.post('/', createOpd)
router.get('/', getOPDs)
router.get('/:id', getOPDdetails)
router.get('/printbill/:opdId' , getPrintBillDetails)
router.get('/patient/:id', getOPDsBYpatient)



export default router