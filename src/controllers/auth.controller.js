import { registerUser, loginUser } from '../services/auth.service.js'

async function register(req, res) {
    try {
        const { username, email, password } = req.body
        const user = await registerUser(username, email, password)
        res.status(201).json({ status: 'success', data: user })
    }
    catch (err) {
        if (err.code === '23505') {
            res.status(409).json({ status: 'error', message: 'User already exists' })
        } else {
            res.status(500).json({ status: 'error', message: 'Internal server error' })
            console.error('Registration error', err)
        }
    }
}


async function login(req, res) {
    try {
        const { login, password } = req.body
        const result = await loginUser(login, password)
        if (result === null) {
            return res.status(401).json({ status: 'error', message: 'Incorrect login or password' })
        }
        res.status(200).json(result)
    }
    catch (err) {
        res.status(500).json({ status: 'error', message: 'Internal server error' })
        console.error('Login failed', err)
    }
}


export { register, login }