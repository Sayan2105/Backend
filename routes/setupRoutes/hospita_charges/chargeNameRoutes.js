import { Router } from "express";

import { createChargeName , deleteChargeName, getChargeNameDetails, getChargeNames, updateChargeName} from '../../../Controller/setups/hospitalChargeController.js'

const router = Router()

router.post('/' , createChargeName)
router.get('/' , getChargeNames)
router.get('/:id' , getChargeNameDetails)
router.put('/:id' , updateChargeName)
router.delete('/:id' , deleteChargeName)


export default router