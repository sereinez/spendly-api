import { createExpense } from '../services/expenses.services.js'


async function create(req, res) {
    try {
        const { amount, date_spent, description, category_id } = req.body
        const userId = req.user.id
        const expense = await createExpense(userId, amount, category_id, date_spent, description)
        if (expense == null) {
            return res.status(404).json({ status: 'error', message: 'Category not found' })
        } else {
            res.status(201).json({ status: 'success', data: expense })
        }
    }
    catch (err) {
        res.status(500).json({ status: 'error', message: 'Amount filling error' })
        console.error('Amount filling error', err)
    }
}


export { create }