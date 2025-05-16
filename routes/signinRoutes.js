import { Router } from 'express'
import {signInUser} from '../Controller/signInController.js'

const router = Router()

router.post('/', signInUser)

export default router