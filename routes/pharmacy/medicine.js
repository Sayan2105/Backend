import { Router } from 'express'

import { createMedicine, getMedicines, deleteMedicine, updateMedicine, getMedicineDetails, getMedicineBatches, getMedicinesBYcategory, getMedicineBatchDetails } from '../../Controller/pharmacy/medicine.js'

import { CheckPermission } from '../../middlewares/checkPermission.js'


const router = Router()


// medicines
router.route('/')
    .post(CheckPermission('create:Medicines'), createMedicine)
    .get(getMedicines)

router.route('/:id')
    .get(getMedicineDetails)
    .put(CheckPermission('update:Medicines'), updateMedicine)
    .delete(CheckPermission('delete:Medicines'), deleteMedicine)

router.get('/names/:categoryId', getMedicinesBYcategory)


// for batches
router.get('/batch/:medicineId', getMedicineBatches)
router.get('/batch/details/:id', getMedicineBatchDetails)



export default router