import { Router } from 'express'
import { createOpd, getOPDs, getOPDdetails, getPrintBillDetails, getTreatmentHistory } from '../Controller/opdCotroller.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { ROLES } from '../utils/roles.js'

const router = Router()


router.post('/', createOpd)
router.get('/', authorizedRole([...ROLES.ADMIN_DOC_RECEP, 'patient']), getOPDs)
router.get('/:id', authorizedRole([...ROLES.ALL_USERS]), getOPDdetails)
router.get('/history/:patientId', getTreatmentHistory)


router.get('/printbill/:opdId', authorizedRole(ROLES.ADMIN_RECEPTIONIST), getPrintBillDetails)


export default router