import { Router } from 'express'
import { createTimeline, deleteTimeline, getTimeLineDetails, getTimeLines, updateTimeline } from '../Controller/timelineCotroller.js'



const router = Router()

router.post('/:patientId/:opdId', createTimeline)
router.get('/', getTimeLines)

router.route('/:id')
    .get(getTimeLineDetails)
    .delete(deleteTimeline)
    .put(updateTimeline)


export default router