import { Router } from "express";
import { createFindingName, updateFindingName, deleteFindingName, getFindingNames, getFindingNameDetails } from '../../../Controller/setups/setupFindingController.js'

import { CheckPermission } from '../../../middlewares/checkPermission.js'

const router = Router()

router.post('/', CheckPermission('create:Setup Finding'), createFindingName)
router.put('/:id', CheckPermission('update:Setup Finding'), updateFindingName)
router.delete('/:id', CheckPermission('delete:Setup Finding'), deleteFindingName)
router.get('/:id', getFindingNameDetails)
router.get('/', getFindingNames)


export default router