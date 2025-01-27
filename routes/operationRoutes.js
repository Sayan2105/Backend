import { Router } from 'express'
import { createOperation, getOperationsList, getOperationDetails, deleteOperation, updateOperation } from '../Controller/operationController.js'

const router = Router()



router.post('/:patientId/:caseId', createOperation)
router.get('/', getOperationsList)
router.get('/:id', getOperationDetails)
router.delete('/:id', deleteOperation)
router.put('/:id', updateOperation)



export default router