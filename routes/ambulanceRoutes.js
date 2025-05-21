import { Router } from "express";
import { CheckPermission } from '../middlewares/checkPermission.js'

import { createAmbulance, getAmbulances, deleteAmbulance, updateAmbulance } from "../Controller/ambulance/ambulance.js";
import { createAssignAmbulance, getAssignAmbulances, deleteAssignAmbulance, updateAssignAmbulance, getAssignedAmbulanceInfo } from "../Controller/ambulance/assign.js";



const router = Router();



router.route("/")
    .post(CheckPermission('create:Ambulance'), createAmbulance)
    .get(getAmbulances);

router.route("/:id")
    .delete(CheckPermission('delete:Ambulance'), deleteAmbulance)
    .put(CheckPermission('update:Ambulance'), updateAmbulance)




// Assign Ambulance
router.route("/assign")
    .post(CheckPermission('create:Assign Ambulance'), createAssignAmbulance)
    .get(getAssignAmbulances)

router.route("/assign/:id")
    .delete(CheckPermission('delete:Assign Ambulance'), deleteAssignAmbulance)
    .put(CheckPermission('update:Assign Ambulance'), updateAssignAmbulance)
    .get(getAssignedAmbulanceInfo)




export default router;