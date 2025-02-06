import { Router } from "express";
import { createChargeType, updateChargeType, deleteChargeType, getChargeTypes, getChargeTypeDetails, updateChargeTypeModule } from '../../../Controller/setups/hospitalChargeController.js'

const router = Router()

router.post('/', createChargeType)
router.put('/:id', updateChargeType)
router.put('/module/:id', updateChargeTypeModule)
router.put('/:id', updateChargeType)
router.delete('/:id', deleteChargeType)
router.get('/', getChargeTypes)
router.get('/:id', getChargeTypeDetails)


export default router