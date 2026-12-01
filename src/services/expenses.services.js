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

async function getExpenses(userId) {
    const { rows } = await pool.query('SELECT id,category_id,amount,date_spent::text AS date_spent,description,created_at FROM expenses WHERE (user_id = $1) ORDER BY expenses.date_spent DESC , id DESC  ', [userId])
    return rows
}


export { createExpense, getExpenses }