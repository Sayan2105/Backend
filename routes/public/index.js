import { Router } from 'express'
import { getAllNews } from '../../Controller/setups/hompage/news.js'
import { getAllAnnualCalendar } from '../../Controller/setups/hompage/annualCalendar.js'
import { getHomepageEvents } from '../../Controller/setups/hompage/event.js'

const router = Router()

router.get('/latest-news', getAllNews)
router.get('/annual-calendar', getAllAnnualCalendar)
router.get('/events', getHomepageEvents)


export default router