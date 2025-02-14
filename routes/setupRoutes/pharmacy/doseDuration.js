import { Router } from "express";
import { createDoseDuration, deleteDoseDuration, getDoseDurations } from '../../../Controller/setups/setupPharmacy.js'

const router = Router()


router.post('/', createDoseDuration)
router.get('/', getDoseDurations)
router.delete('/:id', deleteDoseDuration)



export default router