import { Router } from 'express'
import patientRoutes from './patientRoutes.js'
import signInRoutes from './signinRoutes.js'
import staffRoutes from './staffRoutes.js'
import appointmentRoutes from './appointmentRoutes.js'
import rosterRoutes from './rosterRoutes.js'
import pharmacyRoutes from './pharmacyRoutes.js'
import purcahseMedicineRoutes from './purchaseMedicineRoutes.js'
import opdRoutes from './opdRoutes.js'
import ipdRoutes from './ipd-routes.js'
import consultantRegRoutes from './consultan-reg-routes.js'
import opdMedicationRoutes from './opdMedictaionRoutes.js'
import vitalRoutes from './vitalRoutes.js'
import operationRoutes from './operationRoutes.js'
import timelineRoutes from './timelineRoutes.js'
import chargeRoutes from './chargeRoutes.js'
import paymentRoutes from './paymentRoutes.js'
import prescriptionRoutes from './prescriptionRoutes.js'
import hospital_chargeRoutes from '../routes/setupRoutes/hospita_charges/hospitalChargeRoutes.js'
import setupOperationRoutes from './setupRoutes/operations/setupOperationRoutes.js'
import setupEventRoutes from './setupRoutes/events/eventRoutes.js'
import setupFindingRoutes from './setupRoutes/findings/setupFindingRoutes.js'
import setupPharmacyRoutes from './setupRoutes/pharmacy/pharmacyRoutes.js'
import setupVitalRoutes from './setupRoutes/vitals/setupVitalRoutes.js'
import setupPatientRoutes from './setupRoutes/patients/patients.js'
import setupAuthorizationRoutes from './setupRoutes/authorization/authorizationRoutes.js'
import setupRadiologyRoutes from './setupRoutes/radiology/radiologyRoutes.js'
import setupPathologyRoutes from './setupRoutes/pathology/pathologyRoutes.js'
import dashboardRoutes from './dashboardRoutes/dashboardRoutes.js'
import setupStaffRoutes from './setupRoutes/staff/setup-staff-routes.js'
import setupBedRoutes from './setupRoutes/bed/setupBedRoutes.js'
import radiologyBillRoutes from './radiologyBillRoutes.js'
import pathologyBillRoutes from './pathologyBillRoutes.js'
import dischargeRoutes from './dischargeRoutes.js'
import ambulanceRoutes from './ambulanceRoutes.js'
import bloodBankRoutes from './bloodbankRoutes.js'



// middleware
import { verifyToken } from '../middlewares/AuthMiddleware.js'


const router = Router()


router.use('/api/patient', patientRoutes)
router.use('/api/signin', signInRoutes)
router.use('/api/staff', verifyToken, staffRoutes)
router.use('/api/roster', verifyToken, rosterRoutes)
router.use('/api/appointment', verifyToken, appointmentRoutes)
router.use('/api/pharmacy', verifyToken, pharmacyRoutes)
router.use('/api/purchaseMedicine', verifyToken, purcahseMedicineRoutes)
router.use('/api/opd', verifyToken, opdRoutes)
router.use('/api/ipd', verifyToken, ipdRoutes)
router.use('/api/medication', verifyToken, opdMedicationRoutes)
router.use('/api/vital', verifyToken, vitalRoutes)
router.use('/api/operation', verifyToken, operationRoutes)
router.use('/api/timeline', verifyToken, timelineRoutes)
router.use('/api/charge', verifyToken, chargeRoutes)
router.use('/api/payment', verifyToken, paymentRoutes)
router.use('/api/prescription', verifyToken, prescriptionRoutes)
router.use('/api/dashboard', verifyToken, dashboardRoutes)
router.use('/api/radiologyBill', verifyToken, radiologyBillRoutes)
router.use('/api/pathologyBill', verifyToken, pathologyBillRoutes)
router.use('/api/ambulance', verifyToken, ambulanceRoutes)
router.use('/api/blood-bank', verifyToken, bloodBankRoutes)


router.use('/api/consultantReg', verifyToken, consultantRegRoutes)
router.use('/api/discharge', verifyToken, dischargeRoutes)


// for setups
router.use('/api/hospitalCharge', verifyToken, hospital_chargeRoutes)
router.use('/api/setupOperation', verifyToken, setupOperationRoutes)
router.use('/api/setupFinding', verifyToken, setupFindingRoutes)
router.use('/api/setupPharmacy', verifyToken, setupPharmacyRoutes)
router.use('/api/setupVital', verifyToken, setupVitalRoutes)
router.use('/api/setupPatient', verifyToken, setupPatientRoutes)
router.use('/api/setupEvent', verifyToken, setupEventRoutes)
router.use('/api/setupAuthz', verifyToken, setupAuthorizationRoutes)


router.use('/api/setupRadiology', verifyToken, setupRadiologyRoutes)
router.use('/api/setupPathology', verifyToken, setupPathologyRoutes)


router.use('/api/setupBed', verifyToken, setupBedRoutes)

router.use('/api/setupStaff', verifyToken, setupStaffRoutes)


export default router