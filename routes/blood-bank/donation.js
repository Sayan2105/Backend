import { Router } from "express"
import { CheckPermission } from '../../middlewares/checkPermission.js'
import { createDonation, deleteDonation, getBloodBags, getDonations, updateDonation } from "../../Controller/blood-bank/donation.js"

const router = Router()


router.route("/")
    .post(CheckPermission('create:Blood Donation'), createDonation)
    .get(getDonations);

router.route("/:id")
    .put(CheckPermission('update:Blood Donation'), updateDonation)
    .delete(CheckPermission('delete:Blood Donation'), deleteDonation);

// separate route direct appends to route
router.route("/bags/:group")
    .get(getBloodBags);


export default router