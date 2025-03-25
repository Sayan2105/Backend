import { Router } from 'express'
import { createCharge, deleteCharge, getChargeDEtails, getChargesList, updateCharge } from '../Controller/chargeCotroller.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()

router.post('/:opdId', CheckPermission('create:charges'), createCharge)

router.route('/:id')
    .delete(deleteCharge)
    .put(updateCharge)
    .get(getChargeDEtails)

router.get('/', CheckPermission('view:charges'), getChargesList)

export default router