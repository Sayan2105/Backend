import { Router } from 'express'
import { createTimeline, deleteTimeline, getTimeLines, updateTimeline } from '../Controller/timelineCotroller.js'
import { CheckPermission } from '../middlewares/checkPermission.js'



const router = Router()

router.post('/', CheckPermission('create:Timeline'), createTimeline)
router.get('/', CheckPermission('view:Timeline'), getTimeLines)

router.route('/:id')
    .delete(CheckPermission('delete:Timeline'), deleteTimeline)
    .put(CheckPermission('update:Timeline'), updateTimeline)


export default router