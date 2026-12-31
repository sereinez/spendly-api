import pool from '../config/db.js'


async function createExpense(userId, amount, categoryId, dateSpent, description) {
    if (categoryId != null) {
        const { rows } = await pool.query('SELECT id FROM categories WHERE (user_id = $1 AND id=$2 ) ', [userId, categoryId])
        if (rows.length == 0) {
            return null
        }
    }
    const { rows } = await pool.query('INSERT INTO expenses (user_id,category_id,amount,date_spent,description) VALUES ($1,$2,$3,COALESCE($4::date, CURRENT_DATE),$5) RETURNING id,category_id,amount,date_spent::text AS date_spent,description,created_at', [userId, categoryId, amount, dateSpent, description])
    return rows[0]
}

async function getExpenses(userId, filters) {
    const { from, to, category_id, page, limit } = filters
    const conditions = ['user_id = $1']
    const values = [userId]
    if (from) {
        conditions.push(`expenses.date_spent >= $${values.length + 1}`)
        values.push(from)
    }
    if (to) {
        conditions.push(`expenses.date_spent <= $${values.length + 1}`)
        values.push(to)
    }
    if (category_id) {
        conditions.push(`category_id = $${values.length + 1}`)
        values.push(category_id)
    }
    const { rows: countRows } = await pool.query(`SELECT COUNT (*) FROM expenses WHERE ${conditions.join(' AND ')} `, values)
    const total = Number(countRows[0].count)
    values.push(limit)
    const limitIndex = values.length
    values.push((page - 1) * limit)
    const offsetIndex = values.length
    const { rows } = await pool.query(`SELECT id,category_id,amount,date_spent::text AS date_spent,description,created_at FROM expenses WHERE ${conditions.join(' AND ')} ORDER BY expenses.date_spent DESC ,id DESC  LIMIT $${limitIndex} OFFSET $${offsetIndex}  `, values)

    return { total: total, page: page, limit: limit, list: rows }
}

async function updateExpenses(userId, expensesId, newExpense) {

    const values = []
    const sets = []

    if (newExpense.category_id !== null && newExpense.category_id !== undefined) {
        const { rows } = await pool.query('SELECT id FROM categories WHERE id=$1 AND user_id=$2 ', [newExpense.category_id, userId])
        if (rows.length === 0) {
            return 'category_not_found'
        }
    }
    const { amount, date_spent, description, category_id } = newExpense
    if (amount !== undefined) {
        values.push(amount)
        sets.push(`amount = $${values.length}`)
    }
    if (date_spent !== undefined) {
        values.push(date_spent)
        sets.push(`date_spent = $${values.length}`)
    }
    if (description !== undefined) {
        values.push(description)
        sets.push(`description = $${values.length}`)
    }
    if (category_id !== undefined) {
        values.push(category_id)
        sets.push(`category_id = $${values.length}`)
    }
    values.push(expensesId)
    const expensesIdIndex = values.length
    values.push(userId)
    const userIdIndex = values.length
    const { rows } = await pool.query('UPDATE expenses SET ' + sets.join(', ') + ' WHERE id =$' + expensesIdIndex + ' AND user_id=$' + userIdIndex + ' RETURNING id, amount,date_spent::text AS date_spent,category_id, description, created_at ', values)
    return rows[0] ?? null

}

async function deleteExpenses(userId, expensesId) {
    const result = await pool.query('DELETE FROM expenses WHERE id =$1 AND user_id=$2  ', [expensesId, userId])
    return result.rowCount > 0
}

export { createExpense, getExpenses, deleteExpenses, updateExpenses }

// here