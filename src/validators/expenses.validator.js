import { z } from 'zod'

const expensesSchema = z.object({
    amount: z.number().max(10000000, 'Maximum 10000000').multipleOf(0.01, 'Amount must be a multiple of 0.01').min(0.01, 'Minimum 0.01'),
    date_spent: z.iso.date('Invalid date format').optional(),
    description: z.string().trim().max(200, 'Maximum 200 symbols').min(1, 'Minimum 1 symbol').optional(),
    category_id: z.number().int().positive('Category ID must be a positive integer').optional().nullable()
})


export { expensesSchema }