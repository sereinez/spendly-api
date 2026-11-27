import pg from 'pg'

const Pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL
})

export default Pool