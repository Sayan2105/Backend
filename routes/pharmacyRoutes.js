import { Router } from 'express'
import { createMedicine, getMedicines, deleteMedicine, updateMedicine, getMedicineDetails, getMedicineBatches, getMedicinesBYcategory, getMedicineBatchDetails } from '../Controller/pharmacyController.js'
import { createPharmacyBill, deletePharmacyBill, getPharmacyBillDetails, getPharmacyBills, getPatientPharmacyBill } from '../Controller/pharmacyBillController.js'
import { CheckPermission } from '../middlewares/checkPermission.js'



const router = Router()


// medicines
router.route('/')
    .post(CheckPermission('create:Medicines'), createMedicine)
    .get(getMedicines)

router.route('/:id')
    .get( getMedicineDetails)
    .put(CheckPermission('update:Medicines'), updateMedicine)
    .delete(CheckPermission('delete:Medicines'), deleteMedicine)

router.get('/names/:categoryId', getMedicinesBYcategory)


// for batches
router.get('/batch/:medicineId', getMedicineBatches)
router.get('/batch/details/:id', getMedicineBatchDetails)



// for bills
router.post('/bill', CheckPermission('create:Pharmacy Bill'), createPharmacyBill)
router.get('/bill/list', CheckPermission('view:Pharmacy Bill'), getPharmacyBills)
router.get('/bill/details/:id', CheckPermission('view:Pharmacy Bill'), getPharmacyBillDetails)
router.delete('/bill/:id', CheckPermission('delete:Pharmacy Bill'), deletePharmacyBill)



// for patient section
router.get('/bill/list/patient/:patientId', getPatientPharmacyBill)



export default router