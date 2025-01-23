import { Router } from 'express'
import { createStaff, deleteStaff, getStaffDetails, getStaffsList, updateStaff, resetPassword , getDoctorsList } from '../Controller/staffController.js'

const router = Router()

router.post('/', createStaff)
router.get('/:id', getStaffDetails)
router.get('/', getStaffsList)
router.put('/:id', updateStaff)
router.delete('/:id', deleteStaff)
router.put('/reset/:id', resetPassword)

router.get('/doctor/:date', getDoctorsList)


export default router