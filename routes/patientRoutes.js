import { Router } from 'express'
import { registerPatient, getPatients, getPatientDetails, updatePatient, deletePatient, ResetPassword, getPatientCumulativeReport } from '../Controller/patientController.js'
import { verifyToken } from '../middlewares/AuthMiddleware.js'


const router = Router()

router.route('/')
    .post(registerPatient)
    .get(verifyToken, getPatients)

router.route('/:id')
    .get(verifyToken, getPatientDetails)
    .put(verifyToken, updatePatient)
    .delete(verifyToken, deletePatient)

router.put('/reset/:id', verifyToken, ResetPassword)
router.get('/cumulativeReport/:id', getPatientCumulativeReport)


// router.get('/appointment/:id', getAppointments)

export default router