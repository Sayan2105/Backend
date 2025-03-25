import { Router } from 'express'
import { createRoster, getRosterList, deleteRoster, getRosterDetails, updateRoster } from '../Controller/rosterCotroller.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()

// router.use(authorizedRole(['admin']))

router.route('/')
    .post(CheckPermission('create:duty_roster'), createRoster)
    .get(CheckPermission('view:duty_roster'), getRosterList)

router.route('/:id')
    .get(CheckPermission('view:duty_roster'), getRosterDetails)
    .put(CheckPermission('update:duty_roster'), updateRoster)
    .delete(CheckPermission('delete:duty_roster'), deleteRoster)
    
export default router