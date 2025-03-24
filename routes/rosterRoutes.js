import { Router } from 'express'
import { createRoster, getRosterList, deleteRoster, getRosterDetails, updateRoster } from '../Controller/rosterCotroller.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'


const router = Router()

// router.use(authorizedRole(['admin']))

router.route('/')
    .get(getRosterList)
    .post(createRoster)

router.route('/:id')
    .get(getRosterDetails)
    .put(updateRoster)
    .get(getRosterDetails)
    .delete(deleteRoster)

export default router