import { Router } from 'express'
import { createAppointment, appointments, appointmentDetails, deleteAppointment, updateStatus, getPatientAppointments } from '../Controller/appointmentController.js'

const router = Router()


router.post('/', createAppointment)
router.get('/', appointments)
router.get('/:id', appointmentDetails)
router.delete('/:id', deleteAppointment)

router.put('/status/:id', updateStatus)


// for patients
router.get('/patient/:patientId', getPatientAppointments)



export default router