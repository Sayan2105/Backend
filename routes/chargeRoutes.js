import { Router } from 'express'
import { createCharge, deleteCharge, getChargeDEtails, getChargesList, updateCharge } from '../Controller/chargeCotroller.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()

router.post('/:opdId', CheckPermission('create:charges'), createCharge)

router.route('/:id')
    .delete(CheckPermission('delete:charges'), deleteCharge)
    .put(CheckPermission('update:charges'), updateCharge)
    .get(getChargeDEtails)


router.get('/', getChargesList)



export default router