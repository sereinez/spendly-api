import { z } from 'zod'

const categorySchema = z.object({
    name: z.string().trim().min(1, 'Minimum 1 symbol').max(30, 'Maximum 30 symbols')
})


export { categorySchema }