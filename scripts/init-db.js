import 'dotenv/config'
import pool from '../src/config/db.js'
import { readFile } from 'node:fs/promises'

const schemaPath = new URL('../db/schema.sql', import.meta.url)

async function initDb() {
    try {
        let sql = await readFile(schemaPath, 'utf8')
        await pool.query(sql)
        console.log('Database made successfully!')
    }
    catch (err) {
        console.error('Database initialization failed.', err);
    }
    finally {
        await pool.end()
    }
}


initDb()