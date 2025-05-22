import { Router } from "express"
import { CheckPermission } from '../../middlewares/checkPermission.js'
import { createDonor, deleteDonor, getDonors, updateDonor } from "../../Controller/blood-bank/donor.js"


const router = Router()

router.route("/")
    .post(CheckPermission('create:Blood Donors'), createDonor)
    .get(getDonors)

router.route("/:id")
    .put(CheckPermission('update:Blood Donors'), updateDonor)
    .delete(CheckPermission('delete:Blood Donors'), deleteDonor);


export default router