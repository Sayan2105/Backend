import { Router } from 'express'
import { createCharge, deleteCharge, getChargeDEtails, getChargesList, updateCharge } from '../Controller/OPD&IPD Modules/charge.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()

router.post('/', CheckPermission('create:Charges'), createCharge)

router.route('/:id')
    .delete(CheckPermission('delete:Charges'), deleteCharge)
    .put(CheckPermission('update:Charges'), updateCharge)
    .get(getChargeDEtails)


router.get('/', getChargesList)



export default router