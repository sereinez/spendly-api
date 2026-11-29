import jwt from 'jsonwebtoken'

function authenticate(req, res, next) {

    const authHeader = req.headers.authorization
    if (authHeader === undefined) {
        return res.status(401).json({ status: 'error', message: 'No header' })
    }
    const token = authHeader.split(' ')

    if (!(token[0] === 'Bearer' && token[1] !== undefined)) {
        return res.status(401).json({ status: 'error', message: 'Conditions not met' })
    }
    try {
        const verification = jwt.verify(token[1], process.env.JWT_SECRET)
        req.user = { id: verification.id, username: verification.username }
    }
    catch (err) {
        return res.status(401).json({ status: 'error', message: 'Invalid token' })
    }
    next()

}

export { authenticate }