import { Router } from 'express'
import { createStaff, deleteStaff, getStaffDetails, getStaffsList, updateStaff, resetPassword, getDoctorsList } from '../Controller/staffController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'


const router = Router()

router.route('/')
    .post(CheckPermission('create:human_resource'), createStaff)
    .get(getStaffsList)

router.route('/:id')
    .get(getStaffDetails)
    .put(CheckPermission('update:human_resource'), updateStaff)
    .delete(CheckPermission('delete:human_resource'), deleteStaff)

router.put('/reset/:id', resetPassword)

router.get('/doctor/list', getDoctorsList)


export default router