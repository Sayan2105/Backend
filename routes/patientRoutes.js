import { Router } from 'express'
import { registerPatient, getPatients, getPatientDetails, updatePatient, deletePatient, getAppointments } from '../Controller/patientController.js'

const router = Router()


router.post('/', registerPatient)
router.get('/', getPatients)
router.get('/:id', getPatientDetails)
router.put('/:id', updatePatient)
router.delete('/:id', deletePatient)


router.get('/appointment/:id', getAppointments)

export default router