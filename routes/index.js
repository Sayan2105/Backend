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
router.use('/api/public', publicRoutes)

// ======================
// Authentication Routes
// ======================
router.use('/api/signin', signInRoutes)

// ======================
// Core Application Routes
// ======================
router.use('/api/patient', verifyToken, patientRoutes)
router.use('/api/staff', verifyToken, staffRoutes)
router.use('/api/roster', verifyToken, rosterRoutes)
router.use('/api/appointment', verifyToken, appointmentRoutes)
router.use('/api/pharmacy', verifyToken, pharmacyRoutes)
router.use('/api/opd', verifyToken, opdRoutes)
router.use('/api/ipd', verifyToken, ipdRoutes)
router.use('/api/dashboard', verifyToken, dashboardRoutes)
router.use('/api/radiologyBill', verifyToken, radiologyBillRoutes)
router.use('/api/pathologyBill', verifyToken, pathologyBillRoutes)
router.use('/api/ambulance', verifyToken, ambulanceRoutes)
router.use('/api/blood-bank', verifyToken, bloodBankRoutes)

// ======================
// Shared Features Routes
// ======================
router.use('/api/consultantReg', verifyToken, consultantRegRoutes)
router.use('/api/medication', verifyToken, medicationRoutes)
router.use('/api/vital', verifyToken, vitalRoutes)  // Fixed route path
router.use('/api/operation', verifyToken, operationRoutes)
router.use('/api/timeline', verifyToken, timelineRoutes)
router.use('/api/charge', verifyToken, chargeRoutes)
router.use('/api/payment', verifyToken, paymentRoutes)
router.use('/api/prescription', verifyToken, prescriptionRoutes)
router.use('/api/discharge', verifyToken, dischargeRoutes)

// ======================
// Setup Routes
// ======================

router.use('/api/setup', verifyToken, setupRoutes)


export default router