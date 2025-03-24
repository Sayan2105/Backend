import { Router } from 'express'
import { createAppointment, appointments, appointmentDetails, deleteAppointment, updateStatus } from '../Controller/appointmentController.js'

const router = Router()

router.route('/')
    .post(createAppointment)
    .get(appointments)

router.route('/:id')
    .get(appointmentDetails)
    .delete(deleteAppointment)
  
//updating status
router.put('/status/:id', updateStatus)


export default router