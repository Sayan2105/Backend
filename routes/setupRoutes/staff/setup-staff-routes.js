import { Router } from "express";

import { createDepartment, getDepartments, deleteDepartment, updateDepartment } from "../../../Controller/setups/staff/department.js";
import { createSpecialization, getSpecializations, deleteSpecialization, updateSpecialization } from "../../../Controller/setups/staff/specialization.js";
import { createDesignation, getDesignations, deleteDesignation, updateDesignation } from "../../../Controller/setups/staff/designation.js";
import { CheckPermission } from "../../../middlewares/checkPermission.js";

const router = Router();

// department

router.route("/department")
    .post(CheckPermission('create:Staff Department'), createDepartment)
    .get(getDepartments);

router.route("/department/:id")
    .put(CheckPermission('update:Staff Department'), updateDepartment)
    .delete(CheckPermission('delete:Staff Department'), deleteDepartment);


// specialization

router.route("/specialization")
    .post(CheckPermission('create:Staff Specialization'), createSpecialization)
    .get(getSpecializations);

router.route("/specialization/:id")
    .put(CheckPermission('update:Staff Specialization'), updateSpecialization)
    .delete(CheckPermission('delete:Staff Specialization'), deleteSpecialization);


// designation

router.route("/designation")
    .post(CheckPermission('create:Staff Designation'), createDesignation)
    .get(getDesignations);

router.route("/designation/:id")
    .put(CheckPermission('update:Staff Designation'), updateDesignation)
    .delete(CheckPermission('delete:Staff Designation'), deleteDesignation);


export default router;