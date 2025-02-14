import { Router } from "express";
import { createDoseInterval, deleteDoseInterval, getDoseIntervals } from '../../../Controller/setups/setupPharmacy.js'

const router = Router()


router.post('/', createDoseInterval)
router.get('/', getDoseIntervals)
router.delete('/:id', deleteDoseInterval)



export default router