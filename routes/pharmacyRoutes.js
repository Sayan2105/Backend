import { Router } from 'express'
import { createMedicine, getMedicines, deleteMedicine, updateMedicine, getMedicineDetails } from '../Controller/pharmacyController.js'

const router = Router()

router.post('/', createMedicine)
router.get('/', getMedicines)
router.get('/:id', getMedicineDetails)
router.put('/:id', updateMedicine)
router.delete('/:id', deleteMedicine)


export default router