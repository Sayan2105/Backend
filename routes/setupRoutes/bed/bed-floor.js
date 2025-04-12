import { Router } from "express";
import { createBedFloor, getBedFloor, deleteBedFloor, updateBedFloor } from "../../../Controller/setups/bed.js";
import { CheckPermission } from "../../../middlewares/checkPermission.js";

const router = Router();


router.route("/")
    .post(CheckPermission('create:bed_floor'), createBedFloor)
    .get(getBedFloor);


router.route("/:id")
    .put(CheckPermission('update:bed_floor'), updateBedFloor)
    .delete(CheckPermission('delete:bed_floor'), deleteBedFloor);


export default router;