function validate(schema, source = 'body') {
    function name(req, res, next) {
        let result = schema.safeParse(req[source])
        if (result.success === false) {
            return res.status(400).json({ status: 'error', message: result.error.issues.map(i => ({ field: i.path.join('.'), errors: i.message })) })
        }
        if (source === 'query') {
            req.validatedQuery = result.data
        } else {
            req.body = result.data
        }
        next()

    }
    return name
}

export { validate }