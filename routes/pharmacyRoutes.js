import { Router } from 'express'
import { createMedicine, getMedicines, deleteMedicine, updateMedicine, getMedicineDetails, getMedicineBatches, getMedicinesBYcategory, getMedicineBatchDetails } from '../Controller/pharmacyController.js'
import { createPharmacyBill, deletePharmacyBill, getPharmacyBillDetails, getPharmacyBills } from '../Controller/pharmacyBillController.js'

const router = Router()

router.post('/', createMedicine)
router.get('/', getMedicines)
router.get('/names/:categoryId', getMedicinesBYcategory)
router.get('/:id', getMedicineDetails)
router.put('/:id', updateMedicine)
router.delete('/:id', deleteMedicine)

// for batches
router.get('/batch/:medicineId', getMedicineBatches)
router.get('/batch/details/:id', getMedicineBatchDetails)


// for bills 
router.post('/bill', createPharmacyBill)
router.get('/bill/list', getPharmacyBills)
router.get('/bill/details/:id', getPharmacyBillDetails)
router.delete('/bill/:id', deletePharmacyBill)
// router.delete('/bill/:id', deletePhar)


export default router