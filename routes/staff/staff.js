import { Router } from 'express'
import { createStaff, deleteStaff, getStaffDetails, getStaffsList, updateStaff, resetPassword } from '../../Controller/staff/staff.js'
import { CheckPermission } from '../../middlewares/checkPermission.js'
import { upload } from '../../middlewares/multer.js'


const router = Router()

const fields = [
    { name: 'image', maxCount: 1 },
    { name: 'aadhar_image', maxCount: 1 },
    { name: 'pan_image', maxCount: 1 },
    { name: 'diploma_image', maxCount: 1 },
    { name: 'graduation_image', maxCount: 1 },
    { name: 'masters_image', maxCount: 1 },
    { name: 'license_image', maxCount: 1 },
];

router.route('/')
    .post(upload.fields(fields), CheckPermission('create:Human Resource'), createStaff)
    .get(getStaffsList)


router.route('/:id')
    .get(getStaffDetails)
    .put(upload.fields(fields), CheckPermission('update:Human Resource'), updateStaff)
    .delete(CheckPermission('delete:Human Resource'), deleteStaff)

router.put('/reset/:id', resetPassword)

export default router