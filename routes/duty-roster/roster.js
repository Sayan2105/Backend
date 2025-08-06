import { Router } from 'express'
import { createOpdRoster, deleteOpdRoster, getAllOpdRosterDoctors, getOpdRosters, getRosterForAppointmentById, updateRoster } from '../../Controller/duty-roster/roster.js'
import { verifyToken } from '../../middlewares/AuthMiddleware.js'
import { CheckPermission } from '../../middlewares/checkPermission.js'

const router = Router()

router.route('/')
    .post(verifyToken, CheckPermission('create:Duty Roster'), createOpdRoster)
    .get(getOpdRosters)

router.route('/:id')
    .delete(verifyToken, CheckPermission('delete:Duty Roster'), deleteOpdRoster)
    .put(verifyToken, CheckPermission('update:Duty Roster'), updateRoster)

router.get('/opdDoctors', getAllOpdRosterDoctors)

router.get('/opdRosterForAppointmentById/:id', getRosterForAppointmentById)


export default router