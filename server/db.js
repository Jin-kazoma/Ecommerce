import mysql from 'mysql2/promise'
import 'dotenv/config'

// A pool keeps a few connections open and reuses them (faster than reconnecting every request)
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  decimalNumbers: true, // return DECIMAL columns (prices) as numbers, not strings
  allowPublicKeyRetrieval: true,
})

export default pool