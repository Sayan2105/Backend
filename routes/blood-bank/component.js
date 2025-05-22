import { Router } from "express"
import { createBloodComponent, deleteBloodComponent, getBloodComponents, getComponentBag } from "../../Controller/blood-bank/component.js"
import { CheckPermission } from '../../middlewares/checkPermission.js'

const router = Router()

router.route("/")
    .post(CheckPermission('create:Blood Component'), createBloodComponent)
    .get(getBloodComponents)

router.route('/:id')
    .delete(CheckPermission('delete:Blood Component'), deleteBloodComponent)

router.get('/bags/:component', getComponentBag)



export default router