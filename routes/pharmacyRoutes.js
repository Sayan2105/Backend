import { Router } from 'express'
import { createMedicine, getMedicines, deleteMedicine, updateMedicine, getMedicineDetails, getMedicineBatches, getMedicinesBYcategory, getMedicineBatchDetails } from '../Controller/pharmacyController.js'
import { createPharmacyBill, deletePharmacyBill, getPharmacyBillDetails, getPharmacyBills, getPatientPharmacyBill } from '../Controller/pharmacyBillController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'



const router = Router()


// medicines
router.route('/')
    .post(CheckPermission('create:medicines'), createMedicine)
    .get(getMedicines)

router.route('/:id')
    .get( getMedicineDetails)
    .put(CheckPermission('update:medicines'), updateMedicine)
    .delete(CheckPermission('delete:medicines'), deleteMedicine)

router.get('/names/:categoryId', getMedicinesBYcategory)


// for batches
router.get('/batch/:medicineId', getMedicineBatches)
router.get('/batch/details/:id', getMedicineBatchDetails)



// for bills
router.post('/bill', CheckPermission('create:pharmacy_bill'), createPharmacyBill)
router.get('/bill/list', CheckPermission('view:pharmacy_bill'), getPharmacyBills)
router.get('/bill/details/:id', CheckPermission('view:pharmacy_bill'), getPharmacyBillDetails)
router.delete('/bill/:id', CheckPermission('delete:pharmacy_bill'), deletePharmacyBill)



// for patient section
router.get('/bill/list/patient/:patientId', getPatientPharmacyBill)



export default router