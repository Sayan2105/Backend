import { Router } from 'express'
import { createOpd, getOPDs, getOPDdetails , getOPDsBYpatient} from '../Controller/opdCotroller.js'

const router = Router()


router.post('/', createOpd)
router.get('/', getOPDs)
router.get('/:id', getOPDdetails)
router.get('/patient/:id', getOPDsBYpatient)



export default router