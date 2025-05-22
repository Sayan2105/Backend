import { Router } from "express"
import { CheckPermission } from '../../middlewares/checkPermission.js'
import { createIssueBlood, deleteIssueBlood, getIssueBloodBYId, getIssueBloods, updateIssueBlood } from "../../Controller/blood-bank/issue-blood.js"

const router = Router()


router.route("/")
    .post(CheckPermission('create:Issue Blood'), createIssueBlood)
    .get(getIssueBloods);

router.route("/:id")
    .get(getIssueBloodBYId)
    .put(CheckPermission('update:Issue Blood'), updateIssueBlood)
    .delete(CheckPermission('delete:Issue Blood'), deleteIssueBlood);



export default router