import { Router } from 'express'
import { createAppointment } from '../../Controller/appointment/appointment.js'
import { getAllAnnualCalendar } from '../../Controller/setups/hompage/annualCalendar.js'
import { getHomepageEvents } from '../../Controller/setups/hompage/event.js'
import { getAllNews } from '../../Controller/setups/hompage/news.js'
import { getSpecializations } from '../../Controller/setups/staff/specialization.js'
import { createAdmin, getDoctorsForHomePage } from '../../Controller/staff/staff.js'
import { upload } from '../../middlewares/multer.js'


const router = Router()

router.get('/latest-news', getAllNews)
router.get('/annual-calendar', getAllAnnualCalendar)
router.get('/events', getHomepageEvents)
router.get('/doctors', getDoctorsForHomePage)
router.get('/specializations', getSpecializations)
router.post('/create-appointment', createAppointment)
router.post('/create-admin', upload.none(), createAdmin)


export default router