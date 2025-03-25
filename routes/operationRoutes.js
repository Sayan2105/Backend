import { Router } from 'express'
import { createOperation, getOperationsList, getOperationDetails, deleteOperation, updateOperation } from '../Controller/operationController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'



const router = Router()


router.post('/:patientId/:opdId', CheckPermission('create:operation'), createOperation)
router.get('/', CheckPermission('view:operation'), getOperationsList)

router.route('/:id')
    .get(CheckPermission('view:operation'), getOperationDetails)
    .delete(CheckPermission('delete:operation'), deleteOperation)
    .put(CheckPermission('update:operation'), updateOperation)


export default router