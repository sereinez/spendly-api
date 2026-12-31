import { Router } from 'express'
import { authenticate } from '../middleware/middleware.js'
import { validate } from '../middleware/validate.js'
import { expensesSchema, expensesQuerySchema, expensesUpdateSchema } from '../validators/expenses.validator.js'
import { create, getAll, deleteEx, update  } from '../controllers/expenses.controller.js'

const expensesRouter = Router()
expensesRouter.use(authenticate)
expensesRouter.post('/', validate(expensesSchema), create)
expensesRouter.get('/',validate(expensesQuerySchema,'query'),getAll)
expensesRouter.delete('/:id', deleteEx)
expensesRouter.patch('/:id', validate(expensesUpdateSchema), update)

export default expensesRouter