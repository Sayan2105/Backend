import { Router } from 'express'
import { createPurcahse, getPurchseList , getPurchaseDetails} from '../Controller/purchaseMedicineController.js'

const router = Router()


router.post('/', createPurcahse)
router.get('/', getPurchseList)
router.get('/:id', getPurchaseDetails)



export default router
