import { Router } from "express"
import { CheckPermission } from '../middlewares/checkPermission.js'

import { createDonor, getDonors, updateDonor, deleteDonor } from "../Controller/blood-bank/donor.js"
import { createDonation, getDonations, updateDonation, deleteDonation, getBloodBags } from "../Controller/blood-bank/donation.js"
import { createIssueBlood, getIssueBloods, updateIssueBlood, deleteIssueBlood, getIssueBloodBYId } from "../Controller/blood-bank/issue-blood.js"
import { createBloodComponent, getBloodComponents, deleteBloodComponent, getComponentBag } from "../Controller/blood-bank/component.js"
import { createIssueBloodComponent, getIssueBloodComponents, getIssueBloodComponentById, deleteIssueBloodComponent } from "../Controller/blood-bank/issue-component.js"
import { check } from "prisma"


const router = Router()

router.route("/donor")
    .post(CheckPermission('create:Blood Donors'), createDonor)
    .get(getDonors)

router.route("/donor/:id")
    .put(CheckPermission('update:Blood Donors'), updateDonor)
    .delete(CheckPermission('delete:Blood Donors'), deleteDonor);


// donations

router.route("/donation")
    .post(CheckPermission('create:Blood Donation'), createDonation)
    .get(getDonations);

router.route("/donation/:id")
    .put(CheckPermission('update:Blood Donation'), updateDonation)
    .delete(CheckPermission('delete:Blood Donation'), deleteDonation);

// separate route direct appends to route
router.route("/bags/:group")
    .get(getBloodBags);



// issue blood
router.route("/issue-blood")
    .post(CheckPermission('create:Issue Blood'), createIssueBlood)
    .get(getIssueBloods);

router.route("/issue-blood/:id")
    .get(getIssueBloodBYId)
    .put(CheckPermission('update:Issue Blood'), updateIssueBlood)
    .delete(CheckPermission('delete:Issue Blood'), deleteIssueBlood);


// componets
router.route("/component")
    .post(CheckPermission('create:Blood Component'), createBloodComponent)
    .get(getBloodComponents)

router.route('/component/:id')
    .delete(CheckPermission('delete:Blood Component'), deleteBloodComponent)


// Blood component bag

router.get('/componentBags/:component', getComponentBag)


// issue blood component
router.route('/issue-component')
    .post(CheckPermission('create:Issue Blood Component'), createIssueBloodComponent)
    .get(getIssueBloodComponents)

router.route('/issue-component/:id')
    .delete(CheckPermission('delete:Issue Blood Component'), deleteIssueBloodComponent)
    .get(getIssueBloodComponentById)

export default router