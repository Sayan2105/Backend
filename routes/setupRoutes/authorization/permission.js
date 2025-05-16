import { Router } from "express";

import { createPermission, deletePermission, getPermissions } from '../../../Controller/setups/authorization.js'

const router = Router()


router.route('/:roleId')
    .post(createPermission)

router.route('/:id')
    .delete(deletePermission)

router.route('/')
    .get(getPermissions)

export default router