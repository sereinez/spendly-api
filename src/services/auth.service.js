import bcrypt from 'bcrypt'
import pool from '../config/db.js'

async function registerUser(username, email, password) {
    const hashedPassword = await bcrypt.hash(password, 12)
    const { rows } = await pool.query('INSERT INTO users (username,email,password_hash) VALUES ($1,$2,$3) RETURNING id,username,email', [username, email, hashedPassword])
    return rows[0]
}

export { registerUser }