import { Router } from 'express'
import { createOperation, getOperationsList, getOperationDetails, deleteOperation, updateOperation } from '../Controller/operationController.js'



const router = Router()


router.post('/:patientId/:opdId', createOperation)
router.get('/', getOperationsList)

router.route('/:id')
    .get(getOperationDetails)
    .delete(deleteOperation)
    .put(updateOperation)


export default router