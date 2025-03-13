import { Router } from 'express'

import { createCharge, deleteCharge, getChargeDEtails, getChargesList, updateCharge } from '../Controller/chargeCotroller.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { ROLES } from '../utils/roles.js'


const router = Router()



router.post('/:opdId', authorizedRole(ROLES.ADMIN_RECEPTIONIST), createCharge)
router.delete('/:id', authorizedRole(ROLES.ADMIN_RECEPTIONIST), deleteCharge)
router.put('/:id', authorizedRole(ROLES.ADMIN_RECEPTIONIST), updateCharge)
router.get('/:id', authorizedRole([...ROLES.ADMIN_RECEPTIONIST, 'patient']), getChargeDEtails)
router.get('/', authorizedRole([...ROLES.ADMIN_RECEPTIONIST, 'patient']), getChargesList)



export default router