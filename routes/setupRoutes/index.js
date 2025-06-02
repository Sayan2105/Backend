import { Router } from 'express'
import authorization from './authorization/index.js'
import bed from './bed/index.js'
import finding from './finding/index.js'
import charge from './charges/index.js'
import event from './events/event.js'
import operation from './operations/index.js'
import pharmacy from './pharmacy/index.js'
import pathology from './pathology/index.js'
import radiology from './radiology/index.js'
import patient from './patients/patients.js'
import vital from './vital/vital.js'
import staff from './staff/staff.js'
import homepage from './homepage/index.js'


const router = Router()


router.use('/authz', authorization)
router.use('/bed', bed)
router.use('/finding', finding)
router.use('/charge', charge)
router.use('/event', event)
router.use('/operation', operation)
router.use('/pharmacy', pharmacy)
router.use('/pathology', pathology)
router.use('/patient', patient)
router.use('/radiology', radiology)
router.use('/vital', vital)
router.use('/staff', staff)
router.use('/homepage', homepage)



export default router