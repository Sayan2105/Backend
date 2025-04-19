import { Router } from 'express'
import { createConsultantReg, updateConsulatntReg, deleteConsultantReg, getConsultantRegs } from '../Controller/consultant-register.js'
import { CheckPermission } from '../middlewares/checkPermission.js'



const router = Router()


router.route('/')
    .post(CheckPermission('create:ConsultantReg'), createConsultantReg)
    .get(getConsultantRegs);

router.route('/:id')
    .put(CheckPermission('update:ConsultantReg'), updateConsulatntReg)
    .delete(CheckPermission('delete:ConsultantReg'), deleteConsultantReg)



export default router