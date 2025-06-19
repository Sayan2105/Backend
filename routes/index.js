import { Router } from 'express'
import { verifyToken } from '../middlewares/AuthMiddleware.js'
import ipdRoutes from './IPD/ipd.js'
import opdRoutes from './OPD/opd.js'
import ambulanceRoutes from './ambulance/index.js'
import appointmentRoutes from './appointment/appointment.js'
import signInRoutes from './auth/signin.js'
import bloodBankRoutes from './blood-bank/index.js'
import dashboardRoutes from './dashboard/index.js'
import rosterRoutes from './duty-roster/roster.js'
import pathologyBillRoutes from './pathology/index.js'
import patientRoutes from './patient/patient.js'
import pharmacyRoutes from './pharmacy/index.js'
import radiologyBillRoutes from './radiology/index.js'
import setupRoutes from './setupRoutes/index.js'
import chargeRoutes from './shared/charge.js'
import consultantRegRoutes from './shared/consultan-reg.js'
import dischargeRoutes from './shared/discharge.js'
import medicationRoutes from './shared/medication.js'
import operationRoutes from './shared/operation.js'
import paymentRoutes from './shared/payment.js'
import prescriptionRoutes from './shared/prescription.js'
import timelineRoutes from './shared/timeline.js'
import vitalRoutes from './shared/vital.js'; // Fixed import name
import staffRoutes from './staff/staff.js'
import publicRoutes from './public/index.js'

const router = Router()

// ======================
// Public Routes
// ======================
router.use('/public', publicRoutes)

// ======================
// Authentication Routes
// ======================
router.use('/signin', signInRoutes)

// ======================
// Core Application Routes
// ======================
router.use('/patient', patientRoutes)
router.use('/staff', verifyToken, staffRoutes)
router.use('/roster', verifyToken, rosterRoutes)
router.use('/appointment', verifyToken, appointmentRoutes)
router.use('/pharmacy', verifyToken, pharmacyRoutes)
router.use('/opd', verifyToken, opdRoutes)
router.use('/ipd', verifyToken, ipdRoutes)
router.use('/dashboard', verifyToken, dashboardRoutes)
router.use('/radiologyBill', verifyToken, radiologyBillRoutes)
router.use('/pathologyBill', verifyToken, pathologyBillRoutes)
router.use('/ambulance', verifyToken, ambulanceRoutes)
router.use('/blood-bank', verifyToken, bloodBankRoutes)

// ======================
// Shared Features Routes
// ======================
router.use('/consultantReg', verifyToken, consultantRegRoutes)
router.use('/medication', verifyToken, medicationRoutes)
router.use('/vital', verifyToken, vitalRoutes)  // Fixed route path
router.use('/operation', verifyToken, operationRoutes)
router.use('/timeline', verifyToken, timelineRoutes)
router.use('/charge', verifyToken, chargeRoutes)
router.use('/payment', verifyToken, paymentRoutes)
router.use('/prescription', verifyToken, prescriptionRoutes)
router.use('/discharge', verifyToken, dischargeRoutes)

// ======================
// Setup Routes
// ======================

router.use('/setup', verifyToken, setupRoutes)


export default router