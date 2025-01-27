import { Router } from 'express'
import { createTimeline, deleteTimeline, getTimeLineDetails, getTimeLines, updateTimeline } from '../Controller/timelineCotroller.js'

const router = Router()

router.post('/:patientId/:caseId', createTimeline)
router.get('/', getTimeLines)
router.get('/:id', getTimeLineDetails)
router.delete('/:id', deleteTimeline)
router.put('/:id', updateTimeline)

export default router