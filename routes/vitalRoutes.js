import { Router } from 'express'
import { createVital, getVitals, deleteVital } from '../Controller/vitalCotroller.js'
import { CheckPermission } from '../middlewares/checkPermission.js'



const router = Router()

router.post('/:patientId/:opdId', CheckPermission('create:vitals'), createVital)
router.get('/', CheckPermission('view:vitals'), getVitals)  // accepts query
router.delete('/:id', CheckPermission('delete:vitals'), deleteVital)


export default router