import { createExpense, getExpenses, deleteExpenses, updateExpenses } from '../services/expenses.services.js'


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

async function getAll(req, res) {
    try {
        const query = req.validatedQuery
        const userId = req.user.id
        const all = await getExpenses(userId, query)
        res.status(200).json({ status: 'success', data: all })
    }
    catch (err) {
        res.status(500).json({ status: 'error', message: 'Error' })
        console.error('Expenses list unavialable', err)
    }
}

async function update(req, res) {
    try {
        const userId = req.user.id
        const { amount, date_spent, description, category_id } = req.body
        const expensesId = Number(req.params.id)
        const valid = Number.isInteger(expensesId) && expensesId > 0 && expensesId <= 2147483647
        if (!valid) {
            return res.status(400).json({ status: 'error', message: 'Invalid expense ID' })
        }
        const expense = await updateExpenses(userId, expensesId, { amount, date_spent, description, category_id })
        if (expense === null) {
            return res.status(404).json({ status: 'error', message: 'Expense not found' })
        }
        if (expense === 'category_not_found') {
            return res.status(404).json({ status: 'error', message: 'Category not found' })
        }
         res.status(200).json({ status: 'success', data: expense })

    }

    catch (err) {
        res.status(500).json({ status: 'error', message: 'Updating error' })
        console.error('Expense updating error', err)

    }
}
async function deleteEx(req, res) {
    try {
        const expensesId = Number(req.params.id)
        const valid = Number.isInteger(expensesId) && expensesId > 0 && expensesId <= 2147483647

        if (!valid) {
            return res.status(400).json({ status: 'error', message: 'Invalid expense ID' })
        }
        const userId = req.user.id
        const deleted = await deleteExpenses(userId, expensesId)
        if (deleted === false) {
            return res.status(404).json({ status: 'error', message: `Expense unable to find` })
        } else {
            res.status(200).json({ status: 'success', message: 'Expense deleted.' })
        }
    }
    catch (err) {
        res.status(500).json({ status: 'error', message: 'Expense unable to delete' })
        console.error('Expense deleting error', err)
    }
}


export { create, getAll, deleteEx, update }