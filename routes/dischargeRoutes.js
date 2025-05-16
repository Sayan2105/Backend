import { Router } from "express";

import { createDischarge, deleteDischarge, getDischargeInfo, updateDischarge } from "../Controller/dischargeController.js"

const router = Router()

router.route('/')
    .post(createDischarge)

router.route('/:id')
    .delete(deleteDischarge)
    .put(updateDischarge)
    .get(getDischargeInfo)

export default router