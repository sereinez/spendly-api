import { z } from 'zod'

const expensesSchema = z.object({
    amount: z.number().max(10000000, 'Maximum 10000000').multipleOf(0.01, 'Amount must be a multiple of 0.01').min(0.01, 'Minimum 0.01'),
    date_spent: z.iso.date('Invalid date format').optional(),
    description: z.string().trim().max(200, 'Maximum 200 symbols').min(1, 'Minimum 1 symbol').optional(),
    category_id: z.number().int().positive('Category ID must be a positive integer').optional().nullable()
})

const expensesQuerySchema = z.object({
    from: z.iso.date('Invalid date format').optional(),
    to: z.iso.date('Invalid date format').optional(),
    category_id: z.coerce.number().int().positive('Category ID must be a positive integer').optional(),
    page: z.coerce.number().int().positive('Page must be a positive integer').default(1),
    limit: z.coerce.number().int().positive('limit must be positive number').max(100, 'Maximum 100').default(20)
}).refine((data) => data.from === undefined || data.to === undefined || data.from <= data.to,
    { message: 'from must not exceed to', path: ['to'] })

const expensesUpdateSchema = expensesSchema.partial().refine((data) => Object.keys(data).length > 0,
    { message: 'Provide at least one field' })


export { expensesSchema, expensesQuerySchema, expensesUpdateSchema }

