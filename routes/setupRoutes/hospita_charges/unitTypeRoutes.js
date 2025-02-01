import { Router } from 'express'
import { createChargeUnit, updateUnit, getChargeUnits, deleteUnit , getChargeUnitDEtails} from '../../../Controller/setups/hospitalChargeController.js'


const router = Router()


router.post('/', createChargeUnit)
router.put('/:id', updateUnit)
router.delete('/:id', deleteUnit)
router.get('/', getChargeUnits)
router.get('/:id', getChargeUnitDEtails)



export default router