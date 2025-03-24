import { Router } from 'express'
import { createCharge, deleteCharge, getChargeDEtails, getChargesList, updateCharge } from '../Controller/chargeCotroller.js'



const router = Router()

router.post('/:opdId', createCharge)

router.route('/:id')
    .delete(deleteCharge)
    .put(updateCharge)
    .get(getChargeDEtails)

router.get('/', getChargesList)


export default router