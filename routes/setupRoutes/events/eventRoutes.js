import { Router } from "express";
import { createEvent, getEvents, deleteEvent } from "../../../Controller/setups/eventController.js";
import { authorizedRole } from "../../../middlewares/AuthorizationMiddlware.js";


const router = Router()


router.post('/', authorizedRole('admin'), createEvent)
router.get('/', authorizedRole('admin', 'doctor', 'pharmacist'), getEvents)
router.delete('/:id', authorizedRole('admin'), deleteEvent)


export default router