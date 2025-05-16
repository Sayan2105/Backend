import { Router } from "express";
import medicineGroupRoutes from './medicineGroup.js'
import medicineCompanyRoutes from './medicineCompany.js'
import medicineUnitRoutes from './medicineUnit.js'
import doseDurationRoutes from './doseDuration.js'
import doseIntervalRoutes from './doseInterval.js'
import medicineCategoryRoutes from './medicineCategory.js'

const router = Router()


router.use('/group', medicineGroupRoutes)
router.use('/company', medicineCompanyRoutes)
router.use('/unit', medicineUnitRoutes)
router.use('/duration', doseDurationRoutes)
router.use('/interval', doseIntervalRoutes)
router.use('/category', medicineCategoryRoutes)


export default router