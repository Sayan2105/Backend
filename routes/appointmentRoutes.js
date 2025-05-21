import { Router } from 'express'
import { createAppointment, appointments, appointmentDetails, deleteAppointment, updateAppointment } from '../Controller/appointment/appointment.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()


router.route('/')
    .post(createAppointment)
    .get(appointments)

router.route('/:id')
    .get(appointmentDetails)
    .put(CheckPermission('update:Appointment'), updateAppointment)
    .delete(CheckPermission('delete:Appointment'), deleteAppointment)

router.put('/:id/status', CheckPermission('update:Appointment Status'), updateAppointment)


export default router