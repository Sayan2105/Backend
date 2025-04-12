import { Router } from 'express'
import { createAppointment, appointments, appointmentDetails, deleteAppointment, updateStatus } from '../Controller/appointmentController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()

router.route('/')
    .post(createAppointment)
    .get(appointments)

router.route('/:id')
    .get(appointmentDetails)
    .delete(CheckPermission('delete:appointment'), deleteAppointment)

//updating status
router.put('/status/:id', CheckPermission('update:appointment'), updateStatus)


export default router