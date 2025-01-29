import { Router } from 'express'

import { createCharge, deleteCharge, getChargeDEtails, getChargesList, updateCharge } from '../Controller/chargeCotroller.js'

const router = Router()



router.post('/:caseId', createCharge)
router.delete('/:id', deleteCharge)
router.put('/:id', updateCharge)
router.get('/:id', getChargeDEtails)
router.get('/', getChargesList)

export default router