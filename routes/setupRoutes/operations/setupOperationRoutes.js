import { Router } from "express";
import operationCategoryRoutes from './oprationCategory.js'
import operationNameRoutes from './operationName.js'

const router = Router()

router.use('/category' , operationCategoryRoutes)
router.use('/name' , operationNameRoutes)


export default router