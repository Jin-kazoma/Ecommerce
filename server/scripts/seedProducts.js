import pool from '../db.js'

async function seed() {
  console.log('Seeding brands and products...')

  // 1. Ensure iQOO brand exists
  await pool.query(
    `INSERT INTO brands (name, description) VALUES ('iQOO', 'High-performance gaming phones')
     ON DUPLICATE KEY UPDATE description = VALUES(description)`
  )

  // Get brand map { 'Xiaomi': 1, 'iQOO': 7, ... }
  const [brands] = await pool.query('SELECT brand_id, name FROM brands')
  const brandMap = {}
  brands.forEach(b => { brandMap[b.name] = b.brand_id })

  // 2. Clear old test products (safe re-seed)
  await pool.query('DELETE FROM products')

  // 3. Products list matching your frontend
  const productsToInsert = [
    {
      name: 'Xiaomi 17 Pro Max',
      brand: 'Xiaomi',
      description: 'A large flagship with a rear display, Leica cameras and a very big battery.',
      base_price: 50000,
      rom_type: 'China ROM',
      variants: [
        { color: 'Black', ram_gb: 8, storage_gb: 256, price: 50000, stock_qty: 0, is_main: 1 },
        { color: 'White', ram_gb: 12, storage_gb: 512, price: 80000, stock_qty: 5, is_main: 0 },
        { color: 'Silver', ram_gb: 12, storage_gb: 512, price: 80000, stock_qty: 3, is_main: 0 }
      ]
    },
    {
      name: 'iQOO 13',
      brand: 'iQOO',
      description: 'A fast, smooth flagship built for gaming, with a bright 2K display.',
      base_price: 30000,
      rom_type: 'China ROM',
      variants: [
        { color: 'White', ram_gb: 8, storage_gb: 256, price: 30000, stock_qty: 10, is_main: 1 },
        { color: 'Gray', ram_gb: 12, storage_gb: 512, price: 35000, stock_qty: 8, is_main: 0 }
      ]
    },
    {
      name: 'iQOO Z11 Turbo',
      brand: 'iQOO',
      description: 'Big battery and strong everyday performance at a friendly price.',
      base_price: 25000,
      rom_type: 'China ROM',
      variants: [
        { color: 'Black', ram_gb: 8, storage_gb: 256, price: 25000, stock_qty: 15, is_main: 1 },
        { color: 'Green', ram_gb: 12, storage_gb: 512, price: 30000, stock_qty: 7, is_main: 0 }
      ]
    },
    {
      name: 'Realme GT Neo6',
      brand: 'Realme',
      description: 'Fast charging and a bright display for heavy daily use.',
      base_price: 30000,
      rom_type: 'China ROM',
      variants: [
        { color: 'Silver', ram_gb: 8, storage_gb: 256, price: 30000, stock_qty: 12, is_main: 1 },
        { color: 'Black', ram_gb: 12, storage_gb: 512, price: 33000, stock_qty: 9, is_main: 0 }
      ]
    },
    {
      name: 'Redmi K70 Ultra',
      brand: 'Redmi',
      description: 'A high-refresh flagship killer with a big battery and fast charging.',
      base_price: 29000,
      rom_type: 'China ROM',
      variants: [
        { color: 'Black', ram_gb: 8, storage_gb: 256, price: 29000, stock_qty: 6, is_main: 1 },
        { color: 'White', ram_gb: 12, storage_gb: 512, price: 33000, stock_qty: 11, is_main: 0 }
      ]
    }
  ]

  for (const item of productsToInsert) {
    const brandId = brandMap[item.brand]
    const [pResult] = await pool.query(
      `INSERT INTO products (brand_id, name, description, base_price, rom_type, is_active)
       VALUES (?, ?, ?, ?, ?, 1)`,
      [brandId, item.name, item.description, item.base_price, item.rom_type]
    )

    const productId = pResult.insertId

    for (const v of item.variants) {
      await pool.query(
        `INSERT INTO product_variants (product_id, color, ram_gb, storage_gb, price, stock_qty, is_main)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [productId, v.color, v.ram_gb, v.storage_gb, v.price, v.stock_qty, v.is_main]
      )
    }
    console.log(`Inserted: ${item.name} with ${item.variants.length} variants`)
  }

  console.log('✅ Seeding complete!')
  await pool.end()
}

seed().catch(err => {
  console.error(err)
  process.exit(1)
})