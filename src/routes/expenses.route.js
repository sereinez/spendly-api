import { Router } from 'express'
import { authenticate } from '../middleware/middleware.js'
import { validate } from '../middleware/validate.js'
import { expensesSchema } from '../validators/expenses.validator.js'
import { create } from '../controllers/expenses.controller.js'

const expensesRouter = Router()
expensesRouter.use(authenticate)
expensesRouter.post('/', validate(expensesSchema), create)

export default expensesRouter 