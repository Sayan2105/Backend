import { Router } from 'express'
import { registerPatient, getPatients, getPatientDetails, updatePatient, deletePatient, ResetPassword, getPatientCumulativeReport } from '../Controller/patientController.js'

const router = Router()


router.post('/', registerPatient)
router.get('/', getPatients)
router.get('/:id', getPatientDetails)
router.get('/cumulativeReport/:id', getPatientCumulativeReport)
router.put('/:id', updatePatient)
router.put('/reset/:id', ResetPassword)
router.delete('/:id', deletePatient)


// router.get('/appointment/:id', getAppointments)

export default router