import { Router } from 'express'
import { createVital, getVitals, deleteVital } from '../Controller/vitalCotroller.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { ROLES } from '../utils/roles.js'

const router = Router()

router.post('/:patientId/:opdId', authorizedRole(ROLES.ADMIN_DOCTOR), createVital)
router.get('/', getVitals)  // accepts query
router.delete('/:id', authorizedRole(ROLES.ADMIN_DOCTOR), deleteVital)


export default router