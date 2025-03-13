import { Router } from "express";
import { createEvent, getEvents, deleteEvent } from "../../../Controller/setups/eventController.js";
import { authorizedRole } from "../../../middlewares/AuthorizationMiddlware.js";
import {ROLES} from '../../../utils/roles.js'

const router = Router()


router.post('/', authorizedRole('admin'), createEvent)
router.get('/', authorizedRole(ROLES.ALL_STAFF), getEvents)
router.delete('/:id', authorizedRole('admin'), deleteEvent)


export default router