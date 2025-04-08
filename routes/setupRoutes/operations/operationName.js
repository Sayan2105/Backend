import { Router } from "express";
import { createOperationName, updateOperationName, deleteOperationName, getOperationNames, getOperationNameDetails } from '../../../Controller/setups/operationController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()

router.post('/', CheckPermission('create:setupOperation'), createOperationName)
router.put('/:id', CheckPermission('update:setupOperation'), updateOperationName)
router.delete('/:id', CheckPermission('delete:setupOperation'), deleteOperationName)
router.get('/:id', getOperationNameDetails)
router.get('/', getOperationNames)


export default router