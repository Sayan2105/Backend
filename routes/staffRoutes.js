import { Router } from 'express'
import { createStaff, deleteStaff, getStaffDetails, getStaffsList, updateStaff, resetPassword, getDoctorsList } from '../Controller/staffController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()

router.route('/')
    .post(CheckPermission('create:Human Resource'), createStaff)
    .get(getStaffsList)

router.route('/:id')
    .get(getStaffDetails)
    .put(CheckPermission('update:Human Resource'), updateStaff)
    .delete(CheckPermission('delete:Human Resource'), deleteStaff)

router.put('/reset/:id', resetPassword)

router.get('/doctor/list', getDoctorsList)


export default router