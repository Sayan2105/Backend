import { Router } from "express";
import { createOperationName, updateOperationName, deleteOperationName, getOperationNames, getOperationNameDetails } from '../../../Controller/setups/operationController.js'

const router = Router()

router.post('/', createOperationName)
router.put('/:id', updateOperationName)
router.delete('/:id', deleteOperationName)
router.get('/:id', getOperationNameDetails)
router.get('/', getOperationNames)


export default router