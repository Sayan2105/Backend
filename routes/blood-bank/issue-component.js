import { Router } from "express"
import { CheckPermission } from '../../middlewares/checkPermission.js'
import { createIssueBloodComponent, deleteIssueBloodComponent, getIssueBloodComponentById, getIssueBloodComponents } from "../../Controller/blood-bank/issue-component.js"

const router = Router()

router.route('/')
    .post(CheckPermission('create:Issue Blood Component'), createIssueBloodComponent)
    .get(getIssueBloodComponents)

router.route('/:id')
    .delete(CheckPermission('delete:Issue Blood Component'), deleteIssueBloodComponent)
    .get(getIssueBloodComponentById)


export default router