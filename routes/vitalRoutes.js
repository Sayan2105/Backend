import { Router } from 'express'
import { createVital, getVitals, deleteVital } from '../Controller/vitalCotroller.js'



const router = Router()

router.post('/:patientId/:opdId', createVital)
router.get('/', getVitals)  // accepts query
router.delete('/:id', deleteVital)


export default router