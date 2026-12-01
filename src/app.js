import express from 'express'
import pool from './config/db.js'
import authRouter from './routes/auth.route.js'
import categoryRouter from './routes/category.route.js'
import expensesRouter from './routes/expenses.route.js'

const app = express()
app.use(express.json())
app.get('/health', (req, res) => {
    res.json({ status: 'ok' })
})

app.get('/health/db', async (req, res) => {
    try { await pool.query('SELECT 1'); res.json({ status: 'ok' }) }
    catch (err) { console.error(err); res.status(500).json({ status: 'error', message: 'Database connection failed' }) }
})

app.use('/auth', authRouter)
app.use('/categories', categoryRouter)
app.use('/expenses', expensesRouter)

export default app