import {registerUser} from '../services/auth.service.js'

async function register(req, res) {
    try {
        const { username, email, password } = req.body
        const user = await registerUser(username, email, password)
        res.status(201).json({ status: 'success', data: user })
    }
    catch (err) {
        if (err.code === '23505') {
             res.status(409).json({ status: 'error', message: 'User already exists' })
        }else{
            res.status(500).json({ status: 'error', message: 'Internal server error' })
            console.error('Registration error', err) 
        }
    }
}
export { register }