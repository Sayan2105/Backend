import { Router } from 'express'

import news from './news.js'
import annualCalendar from './annual-calendar.js'
import event from './event.js'

const router = Router()

router.use('/news', news)
router.use('/annual-calendar', annualCalendar)
router.use('/event', event)


export default router