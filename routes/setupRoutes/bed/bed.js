import { Router } from "express";
import { createSetupBed, getSetupBeds, deleteSetupBed, updateSetupBed } from "../../../Controller/setups/bed.js";
import { CheckPermission } from "../../../middlewares/checkPermission.js";

const router = Router();


router.route("/")
    .post(CheckPermission('create:Setup Bed'), createSetupBed)
    .get(getSetupBeds);


router.route("/:id")
    .put(CheckPermission('update:Setup Bed'), updateSetupBed)
    .delete(CheckPermission('delete:Setup Bed'), deleteSetupBed)


export default router;