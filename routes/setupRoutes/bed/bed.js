import { Router } from "express";
import { createSetupBed, getSetupBedDetails, getSetupBeds, deleteSetupBed, updateSetupBed } from "../../../Controller/setups/bed.js";
import { CheckPermission } from "../../../middlewares/checkPermission.js";

const router = Router();


router.route("/")
    .post(CheckPermission('create:setupBed'), createSetupBed)
    .get(getSetupBeds);


router.route("/:id")
    .put(CheckPermission('update:setupBed'), updateSetupBed)
    .delete(CheckPermission('delete:setupBed'), deleteSetupBed)
    .get(getSetupBedDetails);


export default router;