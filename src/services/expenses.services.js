import pool from '../config/db.js'


async function createExpenses(userId,amount,dateSpent,description,categoryId) {
    const { rows } = await pool.query('INSERT INTO expenses (user_id,category_id,amount,date_spent,description) VALUES ($1,$2,$3,$4,$5) RETURNING id,amount,created_at', [userId, categoryId,amount,dateSpent,description])
    return rows[0]
}

async function getExpenses(userId) {
    const { rows } = await pool.query('SELECT id,category_id,amount FROM expenses WHERE (user_id = $1) ORDER BY amount ', [userId])
    return rows
}

async function updateExpenses(userId, categoryId, expensesId, newAmount) {
    const { rows } = await pool.query('UPDATE expenses SET amount=$1 WHERE id =$2 AND user_id=$3 RETURNING category_id, amount ', [userId, categoryId, expensesId, newAmount])
    return rows[0]
}

async function deleteExpenses(userId, categoryId,expensesId) {
    const { rows } = await pool.query('DELETE FROM expenses WHERE id =$1 AND user_id=$2 AND category_id = $3 RETURNING id, amount, created_at ', [userId, categoryId,expensesId])
    return rows[0] 
}


export {createExpenses,getExpenses, updateExpenses, deleteExpenses }