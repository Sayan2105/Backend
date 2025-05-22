import { Router } from "express";
import { createPathologyBill, deletePathologyBill, getPathologyBillDetails, getPathologyBillItems, getPathologyBills, updatePathologyBill } from "../../Controller/pathology/bill.js";
import { CheckPermission } from "../../middlewares/checkPermission.js";

const router = Router();



router.route('/')
    .post(CheckPermission('create:Pathology Bill'), createPathologyBill)
    .get(CheckPermission('view:Pathology Bill'), getPathologyBills)

router.route('/:id')
    .get(CheckPermission('view:Pathology Bill'), getPathologyBillDetails)
    .put(CheckPermission('update:Pathology Bill'), updatePathologyBill)
    .delete(CheckPermission('delete:Pathology Bill'), deletePathologyBill)


// it is for opd or ipd lab investigations page
router.route('/items/:moduleId')
    .get(getPathologyBillItems)






export default router;