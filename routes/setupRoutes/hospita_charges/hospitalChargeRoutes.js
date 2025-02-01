import { Router } from "express";

import unitTypeRoutes from './unitTypeRoutes.js'
import taxesRoutes from './taxesRoutes.js'

const router = Router()


router.use('/unit', unitTypeRoutes)
router.use('/tax', taxesRoutes)



export default router