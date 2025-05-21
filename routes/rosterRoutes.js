import { Router } from 'express'
import { createRoster, getRosterList, deleteRoster, updateRoster, getRosterdoctors } from '../Controller/duty-roster/roster.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()

// router.use(authorizedRole(['admin']))

router.route('/')
    .post(CheckPermission('create:Duty Roster'), createRoster)
    .get(getRosterList)

router.route('/:id')
    .put(CheckPermission('update:Duty Roster'), updateRoster)
    .delete(CheckPermission('delete:Duty Roster'), deleteRoster)

router.get('/doctors', getRosterdoctors)

export default router