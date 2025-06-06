import { Router } from 'express'
import { createRoster, getRosterList, deleteRoster, updateRoster, getRosterdoctors } from '../../Controller/duty-roster/roster.js'
import { CheckPermission } from '../../middlewares/checkPermission.js'
import { verifyToken } from '../../middlewares/AuthMiddleware.js'


const router = Router()

// router.use(authorizedRole(['admin']))

router.route('/')
    .post(verifyToken, CheckPermission('create:Duty Roster'), createRoster)
    .get(getRosterList)

router.route('/:id')
    .put(verifyToken, CheckPermission('update:Duty Roster'), updateRoster)
    .delete(verifyToken, CheckPermission('delete:Duty Roster'), deleteRoster)

router.get('/doctors', getRosterdoctors)

export default router