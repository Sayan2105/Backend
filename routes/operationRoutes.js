import { Router } from 'express'
import { createOperation, getOperationsList, getOperationDetails, deleteOperation, updateOperation } from '../Controller/operationController.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { ROLES } from '../utils/roles.js'

const router = Router()



router.post('/:patientId/:opdId', authorizedRole(ROLES.ADMIN_DOCTOR), createOperation)
router.get('/', getOperationsList)
router.get('/:id', getOperationDetails)
router.delete('/:id', authorizedRole(ROLES.ADMIN_DOCTOR), deleteOperation)
router.put('/:id', authorizedRole(ROLES.ADMIN_DOCTOR), updateOperation)



export default router