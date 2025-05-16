import { Router } from "express";
import { createOperationName, updateOperationName, deleteOperationName, getOperationNames, getOperationNameDetails } from '../../../Controller/setups/operationController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()

router.post('/', CheckPermission('create:Setup Operation'), createOperationName)
router.put('/:id', CheckPermission('update:Setup Operation'), updateOperationName)
router.delete('/:id', CheckPermission('delete:Setup Operation'), deleteOperationName)
router.get('/:id', getOperationNameDetails)
router.get('/', getOperationNames)


export default router