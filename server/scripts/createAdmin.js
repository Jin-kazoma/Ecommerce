// Usage:  node scripts/createAdmin.js admin@mobosen.test admin123 "Store Admin"
import bcrypt from 'bcryptjs'
import pool from '../db.js'

const [email, password, name = 'Store Admin'] = process.argv.slice(2)

if (!email || !password) {
  console.log('Usage: node scripts/createAdmin.js <email> <password> ["Full Name"]')
  process.exit(1)
}

const hash = await bcrypt.hash(password, 10) // 10 = how slow/strong the hashing is

await pool.query(
  `INSERT INTO users (full_name, email, password_hash, role)
   VALUES (?, ?, ?, 'ADMIN')
   ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = 'ADMIN'`,
  [name, email.toLowerCase(), hash]
)

console.log(`Admin ready: ${email}`)
await pool.end()