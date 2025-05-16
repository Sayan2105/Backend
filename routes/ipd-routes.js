import { Router } from 'express'
import {
    createIpd,
    deleteIpd,
    updateIpd,
    getIPDs,
    getIpdById,
    getIpdTreatmentHistory,
    getIpdOverview,
    getIpdBillByIpdId
} from '../Controller/IpdController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'



const router = Router()


router.route('/')
    .post(CheckPermission('create:Ipd'), createIpd)
    .get(getIPDs);

router.route('/:id')
    .put(CheckPermission('update:Ipd'), updateIpd)
    .delete(CheckPermission('delete:Ipd'), deleteIpd)
    .get(getIpdById);

router.get('/t/history', getIpdTreatmentHistory)

router.get('/overview/:ipdId', getIpdOverview)

router.get('/bill/:ipdId', getIpdBillByIpdId)

export default router