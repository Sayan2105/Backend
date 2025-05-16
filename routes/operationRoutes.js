import { Router } from 'express'
import { createOperation, getOperationsList, getOperationDetails, deleteOperation, updateOperation } from '../Controller/operationController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'



const router = Router()


router.post('/', CheckPermission('create:Operation'), createOperation)
router.get('/', getOperationsList)

router.route('/:id')
    .get(CheckPermission('view:Operation'), getOperationDetails)
    .delete(CheckPermission('delete:Operation'), deleteOperation)
    .put(CheckPermission('update:Operation'), updateOperation)


export default router