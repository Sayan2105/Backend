import { Router } from 'express'
import { registerPatient, getPatients, getPatientDetails, updatePatient, deletePatient, ResetPassword, getPatientCumulativeReport } from '../Controller/patientController.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { verifyToken } from '../middlewares/AuthMiddleware.js'


const router = Router()


router.post('/', registerPatient)

router.get('/', verifyToken, authorizedRole('admin', "receptionist", 'pharmacist'), getPatients)
router.get('/:id', verifyToken, getPatientDetails)
router.put('/:id', verifyToken, authorizedRole('admin', 'patient'), updatePatient)
router.put('/reset/:id', verifyToken, authorizedRole('admin', 'patient'), ResetPassword)
router.delete('/:id', verifyToken, authorizedRole('admin'), deletePatient)

router.get('/cumulativeReport/:id', getPatientCumulativeReport)


// router.get('/appointment/:id', getAppointments)

export default router