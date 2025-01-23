import { Router } from 'express'
import { createAppointment, appointments, appointmentDetails, deleteAppointment, updateStatus} from '../Controller/appointmentController.js'

const router = Router()


router.post('/', createAppointment)
router.get('/', appointments)
router.get('/:id', appointmentDetails)
router.delete('/:id', deleteAppointment)

router.put('/status/:id', updateStatus)




export default router