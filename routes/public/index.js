import { Router } from 'express'
import { getAllNews } from '../../Controller/setups/hompage/news.js'
import { getAllAnnualCalendar } from '../../Controller/setups/hompage/annualCalendar.js'
import { getHomepageEvents } from '../../Controller/setups/hompage/event.js'
import { getDoctorsForHomePage } from '../../Controller/staff/staff.js'
import { getRosterdoctors , checkDoctorAvailability} from '../../Controller/duty-roster/roster.js'
import { getSpecializations } from '../../Controller/setups/staff/specialization.js'
import { createAppointment } from '../../Controller/appointment/appointment.js'


const router = Router()

router.get('/latest-news', getAllNews)
router.get('/annual-calendar', getAllAnnualCalendar)
router.get('/events', getHomepageEvents)
router.get('/doctors', getDoctorsForHomePage)
router.get('/roster-doctors', getRosterdoctors)
router.get('/specializations', getSpecializations)
router.post('/create-appointment', createAppointment)
router.get('/check-availability', checkDoctorAvailability)

export default router