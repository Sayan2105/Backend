import { Router } from 'express'
import { createNews, getAllNews, deleteNews, updateNews } from '../../../Controller/setups/hompage/news.js'
import { CheckPermission } from '../../../middlewares/checkPermission.js'
import { upload } from '../../../middlewares/multer.js'


const router = Router()


router.route('/')
    .post(upload.single('pdf'), CheckPermission('create:News'), createNews)
    .get(getAllNews)

router.route('/:id')
    .put(upload.single('pdf'), CheckPermission('update:News'), updateNews)
    .delete(CheckPermission('delete:News'), deleteNews)


export default router