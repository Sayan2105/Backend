import { Router } from "express";

import { createRole, deleteRole, getRoleDetails, getRoles, updateRole } from '../../../Controller/setups/authorization.js'

const router = Router()

router.route('/')
    .post(createRole)
    .get(getRoles)

router.route('/:id')
    .put(updateRole)
    .get(getRoleDetails)
    .delete(deleteRole)


export default router