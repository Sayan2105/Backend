import { Router } from 'express'
import {
    createIpd,
    deleteIpd,
    updateIpd,
    getIPDs,
    getIpdById,
    getIpdTreatmentHistory,
    getIpdOverview
} from '../Controller/IpdController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'



const router = Router()


router.route('/')
    .post(CheckPermission('create:ipd'), createIpd)
    .get(getIPDs);

router.route('/:id')
    .put(CheckPermission('update:ipd'), updateIpd)
    .delete(CheckPermission('delete:ipd'), deleteIpd)
    .get(getIpdById);

router.get('/t/history', getIpdTreatmentHistory)

router.get('/overview/:ipdId' , getIpdOverview)

export default router