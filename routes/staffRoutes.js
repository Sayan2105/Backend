import { Router } from 'express'
import { createStaff, deleteStaff, getStaffDetails, getStaffsList, updateStaff, resetPassword } from '../Controller/staffController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'
import { upload } from '../middlewares/multer.js'


const router = Router()

// const files = [
//     { name: 'image', maxCount: 1 },
//     { name: 'document', maxCount: 1 },
// ]


router.route('/')
    .post(upload.single('image'), createStaff)
    .get(getStaffsList)

router.route('/:id')
    .get(getStaffDetails)
    .put(upload.single('image'), CheckPermission('update:Human Resource'), updateStaff)
    .delete(CheckPermission('delete:Human Resource'), deleteStaff)

router.put('/reset/:id', resetPassword)

export default router