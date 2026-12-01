import { Router } from 'express'
import { authenticate } from '../middleware/middleware.js'
import { validate } from '../middleware/validate.js'
import { categorySchema } from '../validators/category.validator.js'
import { create, get, update, deleteC } from '../controllers/category.controller.js'

const categoryRouter = Router()
categoryRouter.use(authenticate)
categoryRouter.post('/', validate(categorySchema), create)
categoryRouter.get('/', get)
categoryRouter.patch('/:id', validate(categorySchema), update)
categoryRouter.delete('/:id', deleteC)


export default categoryRouter 