import { Router } from "express";
import { createBedFloor, getBedFloor, deleteBedFloor, updateBedFloor } from "../../../Controller/setups/bed.js";
import { CheckPermission } from "../../../middlewares/checkPermission.js";

const router = Router();


router.route("/")
    .post(CheckPermission('create:Bed Floor'), createBedFloor)
    .get(getBedFloor);


router.route("/:id")
    .put(CheckPermission('update:Bed Floor'), updateBedFloor)
    .delete(CheckPermission('delete:Bed Floor'), deleteBedFloor);


export default router;