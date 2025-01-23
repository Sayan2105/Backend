import { Router } from 'express'
import { createRoster, getRosterList, deleteRoster, getRosterDetails, updateRoster} from '../Controller/rosterCotroller.js'

const router = Router()


router.post('/', createRoster)
router.get('/', getRosterList)
router.get('/:id', getRosterDetails)
router.put('/:id', updateRoster)
router.get('/:id', getRosterDetails)
router.delete('/:id', deleteRoster)


export default router