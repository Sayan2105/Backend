import { Router } from 'express'
import { createConsultantReg, updateConsulatntReg, deleteConsultantReg, getConsultantRegs } from '../Controller/OPD&IPD Modules/consultant-register.js'
import { CheckPermission } from '../middlewares/checkPermission.js'



const router = Router()


router.route('/')
    .post(CheckPermission('create:Consultant Reg'), createConsultantReg)
    .get(getConsultantRegs);

router.route('/:id')
    .put(CheckPermission('update:Consultant Reg'), updateConsulatntReg)
    .delete(CheckPermission('delete:Consultant Reg'), deleteConsultantReg)



export default router