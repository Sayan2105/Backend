import { Router } from 'express'
import { createTimeline, deleteTimeline, getTimeLineDetails, getTimeLines, updateTimeline } from '../Controller/timelineCotroller.js'
import { authorizedRole } from '../middlewares/AuthorizationMiddlware.js'
import { ROLES } from '../utils/roles.js'


const router = Router()

router.post('/:patientId/:opdId', authorizedRole(ROLES.ADMIN_DOCTOR), createTimeline)
router.get('/', getTimeLines)
router.get('/:id', getTimeLineDetails)
router.delete('/:id', authorizedRole(ROLES.ADMIN_DOCTOR), deleteTimeline)
router.put('/:id', authorizedRole(ROLES.ADMIN_DOCTOR), updateTimeline)

export default router