function validate(schema) {
    function name(req, res, next) {
        let result = schema.safeParse(req.body)
        if (result.success === false) {
            return res.status(400).json({ status: 'error', message: result.error.issues.map(i => ({ field: i.path.join('.'), errors: i.message })) })
        }

        req.body = result.data
        next()

    }
    return name
}

export { validate }