import pool from '../config/db.js'

async function createCategory(userId, name) {
    const { rows } = await pool.query('INSERT INTO categories (user_id,name) VALUES ($1,$2) RETURNING id,name,created_at', [userId, name])
    return rows[0]
}

async function getCategories(userId) {
    const { rows } = await pool.query('SELECT id,name,created_at FROM categories WHERE (user_id = $1) ORDER BY name ', [userId])
    return rows
}

async function updateCategory(userId, categoryId, newName) {
    const { rows } = await pool.query('UPDATE categories SET name=$1 WHERE id =$2 AND user_id=$3 RETURNING id, name, created_at ', [newName, categoryId, userId])
    return rows[0]
}

async function deleteCategory(userId, categoryId) {
    const result = await pool.query('DELETE FROM categories WHERE id =$1 AND user_id=$2  ', [categoryId, userId])
    return result.rowCount > 0
}

export { createCategory, getCategories, updateCategory, deleteCategory }