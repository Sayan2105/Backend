import { Router } from "express";

import unitTypeRoutes from './unitTypeRoutes.js'
import taxesRoutes from './taxesRoutes.js'
import chargeTypeRoutes from './chargeTypeRoutes.js'
import categoryRoutes from './categoryRoutes.js'
import chargeNameRoutes from './chargeNameRoutes.js'


const router = Router()


router.use('/unit', unitTypeRoutes)
router.use('/tax', taxesRoutes)
router.use('/type', chargeTypeRoutes)
router.use('/category', categoryRoutes)
router.use('/name', chargeNameRoutes)



export default router