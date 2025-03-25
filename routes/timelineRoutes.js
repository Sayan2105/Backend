import { Router } from 'express'
import { createTimeline, deleteTimeline, getTimeLineDetails, getTimeLines, updateTimeline } from '../Controller/timelineCotroller.js'
import { CheckPermission } from '../middlewares/checkPermission.js'



const router = Router()

router.post('/:patientId/:opdId', CheckPermission('create:timeline'), createTimeline)
router.get('/', CheckPermission('view:timeline'), getTimeLines)

router.route('/:id')
    .get(getTimeLineDetails)
    .delete(CheckPermission('delete:timeline'), deleteTimeline)
    .put(CheckPermission('update:timeline'), updateTimeline)


export default router