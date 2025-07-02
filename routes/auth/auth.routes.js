import { Router } from 'express'
import { signInUser, signOut, checkAuth, forgetPassword, resetPassword } from '../../Controller/auth/auth.controller.js'
import { verifyToken } from '../../middlewares/AuthMiddleware.js'

const router = Router()

router.post('/signin', signInUser)
router.post('/signout', signOut)
router.get('/check-auth', verifyToken, checkAuth)
router.post('/forgot-password', forgetPassword)
router.post('/reset-password', resetPassword)

export default router