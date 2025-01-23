import { Router } from 'express'
import { createOpd, getOPDs, getOPDdetails } from '../Controller/opdCotroller.js'

const router = Router()


router.post('/', createOpd)
router.get('/', getOPDs)
router.get('/:caseId', getOPDdetails)



export default router