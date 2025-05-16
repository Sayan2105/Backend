import { Router } from "express";
import findingCategoryRoutes from './findingCategory.js'
import findingNameRoutes from './findingName.js'

const router = Router()

router.use('/category' , findingCategoryRoutes)
router.use('/name' , findingNameRoutes)


export default router
