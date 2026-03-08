
require('dotenv').config();
console.log('DATABASE_URL:', process.env.DATABASE_URL ? '[REDACTED]' : 'UNDEFINED');
const { Pool } = require('pg');

async function checkDb() {
    const pool = new Pool({
        connectionString: process.env.DATABASE_URL
    });

    try {
        const res = await pool.query('SELECT current_database(), current_user');
        console.log('Connected to:', res.rows[0]);

        const tables = await pool.query("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'");
        console.log('Tables in public schema:', tables.rows.map(r => r.table_name));

        if (tables.rows.some(r => r.table_name === 'users')) {
            const userCount = await pool.query('SELECT count(*) FROM users');
            console.log('User count:', userCount.rows[0].count);
        } else {
            console.warn('USERS TABLE MISSING!');
        }

    } catch (err) {
        console.error('Database Connection Error:', err.message);
    } finally {
        await pool.end();
    }
}

checkDb();
