import { Router } from "express";
import { createBedGroup, getBedGroupDetails, getBedGroups, deleteBedGroup, updateBedGroup } from "../../../Controller/setups/bed.js";
import { CheckPermission } from "../../../middlewares/checkPermission.js";

const router = Router();


router.route("/")
    .post(CheckPermission('create:Bed Group'), createBedGroup)
    .get(getBedGroups);


router.route("/:id")
    .put(CheckPermission('update:Bed Group'), updateBedGroup)
    .delete(CheckPermission('delete:Bed Group'), deleteBedGroup)
    .get(getBedGroupDetails);


export default router;