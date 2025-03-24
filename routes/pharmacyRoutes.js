import { Router } from 'express'
import { createMedicine, getMedicines, deleteMedicine, updateMedicine, getMedicineDetails, getMedicineBatches, getMedicinesBYcategory, getMedicineBatchDetails } from '../Controller/pharmacyController.js'
import { createPharmacyBill, deletePharmacyBill, getPharmacyBillDetails, getPharmacyBills, getPatientPharmacyBill } from '../Controller/pharmacyBillController.js'



const router = Router()


// medicines
router.route('/')
    .post(createMedicine)
    .get(getMedicines)

router.route('/:id')
    .get(getMedicineDetails)
    .put(updateMedicine)
    .delete(deleteMedicine)

router.get('/names/:categoryId', getMedicinesBYcategory)



// for batches
router.get('/batch/:medicineId', getMedicineBatches)
router.get('/batch/details/:id', getMedicineBatchDetails)



// for bills 
router.post('/bill', createPharmacyBill)
router.get('/bill/list', getPharmacyBills)
router.get('/bill/details/:id', getPharmacyBillDetails)
router.delete('/bill/:id', deletePharmacyBill)



// for patient section
router.get('/bill/list/patient/:patientId', getPatientPharmacyBill)



export default router