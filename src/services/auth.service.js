import bcrypt from 'bcrypt'
import pool from '../config/db.js'
import jwt from 'jsonwebtoken'

async function registerUser(username, email, password) {
  const hashedPassword = await bcrypt.hash(password, 12)
  const { rows } = await pool.query('INSERT INTO users (username,email,password_hash) VALUES ($1,$2,$3) RETURNING id,username,email', [username, email, hashedPassword])
  return rows[0]
}

async function loginUser(login, password) {
  const { rows } = await pool.query('SELECT id, username,email, password_hash FROM users WHERE (username = $1 OR email = $1) ', [login])
  const user = rows[0]
  if (user === undefined) {
    return null
  }
  const passwordCheck = await bcrypt.compare(password, user.password_hash)
  if (passwordCheck !== true) {
    return null
  }
  const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' })
  return { token, user: { id: user.id, username: user.username, email: user.email } }
}


export { registerUser, loginUser }