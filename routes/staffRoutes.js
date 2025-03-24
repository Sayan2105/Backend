import { Router } from 'express'
import { createStaff, deleteStaff, getStaffDetails, getStaffsList, updateStaff, resetPassword, getDoctorsList } from '../Controller/staffController.js'


const router = Router()

router.route('/')
    .post(createStaff)
    .get(getStaffsList)

router.route('/:id')
    .get(getStaffDetails)
    .put(updateStaff)
    .delete(deleteStaff)

router.put('/reset/:id', resetPassword)

router.get('/doctor/list', getDoctorsList)


export default router