import { Router } from 'express'
import { createVital, getVitals, deleteVital } from '../Controller/vitalCotroller.js'
import { CheckPermission } from '../middlewares/checkPermission.js'



const router = Router()

router.post('/', CheckPermission('create:Vitals'), createVital)
router.get('/', getVitals)  // accepts query
router.delete('/:id', CheckPermission('delete:Vitals'), deleteVital)


export default router