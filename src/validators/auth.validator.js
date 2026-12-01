import { z } from 'zod'

const registerSchema = z.object({
    username: z.string().trim().toLowerCase().min(6, 'Minimum 6 symbols').max(24, 'Maximum 24 symbols').regex(/^[a-z0-9_]+$/, 'Only lower case, numbers and _ allowed'),
    email: z.string().trim().toLowerCase().email('Incorrect format'),
    password: z.string().min(8, 'Minimum 8 symbols').max(64, 'Maximum 64 symbols').regex(/[0-9]/, 'Add number').regex(/[a-z]/, 'Add small letter').regex(/[^0-9a-zA-Z]/, 'Add special symbol')
})

const loginSchema = z.object({
    login: z.string().trim().toLowerCase().min(1, 'Fill in the login'),
    password: z.string().min(1, 'Fill in the password')
})




export { registerSchema, loginSchema }