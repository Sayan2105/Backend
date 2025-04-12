import { Router } from "express";
import { createBedGroup, getBedGroupDetails, getBedGroups, deleteBedGroup, updateBedGroup } from "../../../Controller/setups/bed.js";
import { CheckPermission } from "../../../middlewares/checkPermission.js";

const router = Router();


router.route("/")
    .post(CheckPermission('create:bed_group'), createBedGroup)
    .get(getBedGroups);


router.route("/:id")
    .put(CheckPermission('update:bed_group'), updateBedGroup)
    .delete(CheckPermission('delete:bed_group'), deleteBedGroup)
    .get(getBedGroupDetails);


export default router;