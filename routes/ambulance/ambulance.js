import { Router } from "express";
import { CheckPermission } from '../../middlewares/checkPermission.js'

import { createAmbulance, getAmbulances, deleteAmbulance, updateAmbulance } from "../../Controller/ambulance/ambulance.js";

const router = Router();



router.route("/")
    .post(CheckPermission('create:Ambulance'), createAmbulance)
    .get(getAmbulances);

router.route("/:id")
    .delete(CheckPermission('delete:Ambulance'), deleteAmbulance)
    .put(CheckPermission('update:Ambulance'), updateAmbulance)



export default router;