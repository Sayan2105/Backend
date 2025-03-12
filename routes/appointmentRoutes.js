import { Router } from 'express'
import { createAppointment, appointments, appointmentDetails, deleteAppointment, updateStatus } from '../Controller/appointmentController.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { ROLES } from '../utils/roles.js'

const router = Router()


router.post('/', authorizedRole([...ROLES.ADMIN_RECEPTIONIST, 'patient']), createAppointment)
router.get('/', authorizedRole([...ROLES.ALL_USERS]), appointments)
router.get('/:id', authorizedRole(ROLES.ALL_USERS), appointmentDetails)
router.delete('/:id', authorizedRole(ROLES.ADMIN_RECEPTIONIST), deleteAppointment)

//updating status
router.put('/status/:id', authorizedRole(ROLES.ADMIN_RECEPTIONIST), updateStatus)


export default router