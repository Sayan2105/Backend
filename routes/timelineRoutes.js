import { Router } from 'express'
import { createTimeline, deleteTimeline, getTimeLines, updateTimeline } from '../Controller/timelineCotroller.js'
import { CheckPermission } from '../middlewares/checkPermission.js'



const router = Router()

router.post('/', CheckPermission('create:timeline'), createTimeline)
router.get('/', CheckPermission('view:timeline'), getTimeLines)

router.route('/:id')
    .delete(CheckPermission('delete:timeline'), deleteTimeline)
    .put(CheckPermission('update:timeline'), updateTimeline)


export default router