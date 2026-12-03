import { Router } from 'express'
import { authenticate } from '../middleware/middleware.js'
import { validate } from '../middleware/validate.js'
import { expensesSchema, expensesQuerySchema } from '../validators/expenses.validator.js'
import { create, getAll } from '../controllers/expenses.controller.js'

const expensesRouter = Router()
expensesRouter.use(authenticate)
expensesRouter.post('/', validate(expensesSchema), create)
expensesRouter.get('/',validate(expensesQuerySchema,'query'),getAll)

export default expensesRouter