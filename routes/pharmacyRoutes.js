import { Router } from 'express'
import { createMedicine, getMedicines, deleteMedicine, updateMedicine, getMedicineDetails, getMedicineBatches, getMedicinesBYcategory, getMedicineBatchDetails } from '../Controller/pharmacyController.js'
import { createPharmacyBill, deletePharmacyBill, getPharmacyBillDetails, getPharmacyBills, getPatientPharmacyBill } from '../Controller/pharmacyBillController.js'
import { ROLES } from '../utils/roles.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'


const router = Router()


router.post('/', authorizedRole(ROLES.ADMIN_PHAR), createMedicine)
router.get('/', authorizedRole(ROLES.ADMIN_PHAR), getMedicines)
router.get('/names/:categoryId', authorizedRole(ROLES.ADMIN_PHAR_DOC), getMedicinesBYcategory)
router.get('/:id', getMedicineDetails)
router.put('/:id', authorizedRole(ROLES.ADMIN_PHAR), updateMedicine)
router.delete('/:id', authorizedRole(ROLES.ADMIN_PHAR), deleteMedicine)


// for batches
router.get('/batch/:medicineId', authorizedRole(ROLES.ADMIN_PHAR), getMedicineBatches)
router.get('/batch/details/:id', authorizedRole(ROLES.ADMIN_PHAR), getMedicineBatchDetails)


// for bills 
router.post('/bill', authorizedRole(ROLES.ADMIN_PHAR), createPharmacyBill)
router.get('/bill/list', authorizedRole([...ROLES.ADMIN_PHAR, 'patient']), getPharmacyBills)
router.get('/bill/details/:id', authorizedRole([...ROLES.ADMIN_PHAR, 'patient']), getPharmacyBillDetails)
router.delete('/bill/:id', authorizedRole(ROLES.ADMIN_PHAR), deletePharmacyBill)


// for patient section
router.get('/bill/list/patient/:patientId', authorizedRole([...ROLES.ADMIN_PHAR, 'patient']), getPatientPharmacyBill)



export default router