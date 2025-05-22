import { Router } from "express";
import { createAssignAmbulance, getAssignAmbulances, deleteAssignAmbulance, updateAssignAmbulance, getAssignedAmbulanceInfo } from "../../Controller/ambulance/assign.js";
import { CheckPermission } from '../../middlewares/checkPermission.js'


const router = Router();



router.route("/")
    .post(CheckPermission('create:Assign Ambulance'), createAssignAmbulance)
    .get(getAssignAmbulances)



router.route("/:id")
    .delete(CheckPermission('delete:Assign Ambulance'), deleteAssignAmbulance)
    .put(CheckPermission('update:Assign Ambulance'), updateAssignAmbulance)
    .get(getAssignedAmbulanceInfo)


export default router