import { Router } from "express";
import { CheckPermission } from "../../middlewares/checkPermission.js";

import { createRadiologyBill, getRadiologyBillDetails, getRadiologyBills, getRadiologyBillItems, updateRadiologyBill, deleteRadiologyBill } from "../../Controller/radiology/bill.js";

const router = Router();



router.route('/')
    .post(CheckPermission('create:Radiology Bill'), createRadiologyBill)
    .get(CheckPermission('view:Radiology Bill'), getRadiologyBills)


router.route('/:id')
    .get(CheckPermission('view:Radiology Bill'), getRadiologyBillDetails)
    .put(CheckPermission('update:Radiology Bill'), updateRadiologyBill)
    .delete(CheckPermission('delete:Radiology Bill'), deleteRadiologyBill)


// it is for opd or ipd lab investigations page
router.route('/items/:moduleId')
    .get(getRadiologyBillItems)



export default router;