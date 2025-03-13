import { Router } from 'express'
import { createStaff, deleteStaff, getStaffDetails, getStaffsList, updateStaff, resetPassword, getDoctorsList } from '../Controller/staffController.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { ROLES } from '../utils/roles.js'

const router = Router()

router.route('/')
    .post(authorizedRole('admin'), createStaff)
    .get(authorizedRole(ROLES.ALL_STAFF), getStaffsList)

router.route('/:id')
    .get(authorizedRole(ROLES.ALL_STAFF), getStaffDetails)
    .put(authorizedRole('admin'), updateStaff)
    .delete(authorizedRole('admin'), deleteStaff)

router.put('/reset/:id', authorizedRole(ROLES.ALL_STAFF), resetPassword)

router.get('/doctor/list', getDoctorsList)


export default router