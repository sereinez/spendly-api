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


export { createExpense, getExpenses }