import { Router } from 'express'
import { register, login } from '../controllers/auth.controller.js'
import { validate } from '../middleware/validate.js'
import { registerSchema, loginSchema } from '../validators/auth.validator.js'
import { authenticate } from '../middleware/middleware.js'


const router = Router()

router.post('/register', validate(registerSchema), register)
router.post('/login', validate(loginSchema), login)
router.get('/me', authenticate, (req, res) => res.json())


export default router
