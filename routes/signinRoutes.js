import { Router } from 'express'
import {signInUser} from '../Controller/auth/signIn.js'

const router = Router()

router.post('/', signInUser)

export default router