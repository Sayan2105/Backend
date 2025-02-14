import { Router } from "express";
import { createFindingName, updateFindingName, deleteFindingName, getFindingNames, getFindingNameDetails } from '../../../Controller/setups/setupFindingController.js'

const router = Router()

router.post('/', createFindingName)
router.put('/:id', updateFindingName)
router.delete('/:id', deleteFindingName)
router.get('/:id', getFindingNameDetails)
router.get('/', getFindingNames)


export default router