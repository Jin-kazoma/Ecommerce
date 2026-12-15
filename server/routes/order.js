import { Router } from 'express'
import crypto from 'crypto'
import fs from 'fs/promises'
import jwt from 'jsonwebtoken'
import multer from 'multer'
import { rateLimit } from 'express-rate-limit'
import { fileURLToPath } from 'url'
import pool from '../db.js'

const router = Router()

const SHIPPING_FEE = 150 // same as SHIPPING in Checkout.jsx
const ORDER_STATUSES = ['Pending', 'Paid', 'Shipped', 'Delivered', 'Cancelled']
const PAYMENT_STATUSES = ['Unpaid', 'For Verification', 'Paid', 'Rejected']
const PAYMENT_METHODS = ['cod', 'ewallet', 'bank']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ORDER_NO_RE = /^MB-[A-Z0-9]{10}$/

const PROOF_DIR = fileURLToPath(new URL('../uploads/proofs/', import.meta.url))
await fs.mkdir(PROOF_DIR, { recursive: true })

// ---------------------------------------------------------------------------
// Login helpers. They read the same JWT your login route signs (JWT_SECRET).
// If your token stores the user id under another name, change readUser().
// ---------------------------------------------------------------------------
function readUser(req) {
  const [scheme, token] = (req.headers.authorization || '').split(' ')
  if (scheme !== 'Bearer' || !token) return null
  try {
    const p = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] })
    return { id: p.id ?? p.user_id ?? p.userId, role: p.role }
  } catch {
    return null
  }
}
// Sets req.user if logged in, but lets guests through (guest checkout)
const optionalAuth = (req, res, next) => { req.user = readUser(req); next() }
const requireLogin = (req, res, next) => {
  req.user = readUser(req)
  return req.user ? next() : res.status(401).json({ error: 'Please log in' })
}
const requireAdmin = (req, res, next) => {
  req.user = readUser(req)
  if (!req.user) return res.status(401).json({ error: 'Please log in' })
  return req.user.role === 'ADMIN' ? next() : res.status(403).json({ error: 'Not allowed' })
}

const orderLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, limit: 30, standardHeaders: true, legacyHeaders: false,
  message: { error: 'Too many orders from this connection. Please try again later.' },
})

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
// MB- plus 10 random characters. Hard to guess, so the number itself works as a private link for guests.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
function makeOrderNumber() {
  let s = ''
  for (const b of crypto.randomBytes(10)) s += ALPHABET[b % ALPHABET.length]
  return `MB-${s}`
}

const clean = (v, max) => String(v ?? '').trim().slice(0, max)

// Turn database rows into the same shape the React pages already use
async function loadOrders(whereSql, params, db = pool) {
  const [orders] = await db.query(
    `SELECT * FROM orders_payments ${whereSql} ORDER BY created_at DESC, order_id DESC`, params)
  if (orders.length === 0) return []
  const [items] = await db.query(
    `SELECT i.order_id, i.variant_id, i.quantity, i.unit_price,
            v.color, v.ram_gb, v.storage_gb, v.image_path, p.product_id, p.name, p.rom_type
     FROM order_items i
     JOIN product_variants v ON v.variant_id = i.variant_id
     JOIN products p ON p.product_id = v.product_id
     WHERE i.order_id IN (?)`, [orders.map((o) => o.order_id)])

  return orders.map((o) => ({
    orderNumber: o.order_number,
    placedAt: o.created_at,
    userId: o.user_id,
    items: items.filter((i) => i.order_id === o.order_id).map((i) => ({
      key: String(i.variant_id),
      variantId: i.variant_id,
      productId: i.product_id,
      name: i.name,
      image: i.image_path,
      color: i.color,
      variantLabel: `${i.ram_gb}GB / ${i.storage_gb}GB`,
      romType: i.rom_type,
      price: i.unit_price,
      quantity: i.quantity,
    })),
    subtotal: o.subtotal,
    shipping: o.shipping_fee,
    total: o.total,
    payment: o.payment_method,
    status: o.order_status,
    paymentStatus: o.payment_status,
    paidAt: o.paid_at,
    proofFilePath: o.proof_file_path ? `/${o.proof_file_path}` : null,
    customer: {
      name: o.customer_name,
      firstName: o.customer_name.split(' ')[0],
      email: o.customer_email,
      phone: o.customer_phone,
      address: o.address,
      apartment: o.apartment,
      city: o.city,
      region: o.region,
      postal: o.postal_code,
      country: o.country,
    },
  }))
}

// Who may see / touch one order: an admin, its owner, or (for guest orders) anyone holding the order number
function canAccess(order, user) {
  if (user?.role === 'ADMIN') return true
  if (order.userId == null) return true
  return user != null && Number(user.id) === Number(order.userId)
}

// ---------------------------------------------------------------------------
// POST /api/orders  — place an order (guests allowed)
// Body: { customer:{name,email,phone,address,apartment,city,region,postal,country},
//         payment:'cod'|'ewallet'|'bank', items:[{ variant_id, quantity }] }
// Prices always come from the database, never from the browser.
// ---------------------------------------------------------------------------
router.post('/', orderLimiter, optionalAuth, async (req, res, next) => {
  const body = req.body ?? {}
  const c = body.customer ?? {}

  const name = clean(c.name || `${c.firstName ?? ''} ${c.lastName ?? ''}`, 100)
  const email = clean(c.email, 190).toLowerCase()
  const phone = clean(c.phone, 30) || null
  const address = clean(c.address, 255)
  const apartment = clean(c.apartment, 100) || null
  const city = clean(c.city, 80)
  const region = clean(c.region, 80)
  const postal = clean(c.postal, 20)
  const country = clean(c.country, 60) || 'Philippines'
  const payment = body.payment

  if (name.length < 2) return res.status(400).json({ error: 'Please enter your name' })
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Please enter a valid email address' })
  if (!address || !city || !region || !postal)
    return res.status(400).json({ error: 'Please complete your delivery address' })
  if (!PAYMENT_METHODS.includes(payment))
    return res.status(400).json({ error: 'Please choose a payment method' })
  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 30)
    return res.status(400).json({ error: 'Your bag is empty' })

  // Merge repeated variants and validate quantities
  const wanted = new Map()
  for (const it of body.items) {
    const variantId = Number(it?.variant_id)
    const qty = Number(it?.quantity)
    if (!Number.isInteger(variantId) || variantId < 1 || !Number.isInteger(qty) || qty < 1 || qty > 20)
      return res.status(400).json({ error: 'Invalid item in your bag' })
    wanted.set(variantId, (wanted.get(variantId) ?? 0) + qty)
  }
  // Lock rows in the same order every time so two checkouts can't deadlock each other
  const lines = [...wanted.entries()].sort((a, b) => a[0] - b[0])

  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()

    let subtotal = 0
    const priced = []
    for (const [variantId, qty] of lines) {
      const [rows] = await conn.query(
        `SELECT v.variant_id, v.price, v.stock_qty, p.name, p.is_active
         FROM product_variants v JOIN products p ON p.product_id = v.product_id
         WHERE v.variant_id = ? FOR UPDATE`, [variantId])
      const v = rows[0]
      if (!v || !v.is_active) {
        await conn.rollback()
        return res.status(409).json({ error: 'One of the phones in your bag is no longer available' })
      }
      if (v.stock_qty < qty) {
        await conn.rollback()
        return res.status(409).json({
          error: v.stock_qty === 0
            ? `${v.name} is sold out`
            : `Only ${v.stock_qty} left of ${v.name}`,
        })
      }
      await conn.query('UPDATE product_variants SET stock_qty = stock_qty - ? WHERE variant_id = ?', [qty, variantId])
      subtotal += v.price * qty
      priced.push({ variantId, qty, price: v.price })
    }

    subtotal = Math.round(subtotal * 100) / 100
    const total = subtotal + SHIPPING_FEE

    // Insert the order; retry if the random order number happens to exist already
    let orderId, orderNumber
    for (let attempt = 0; attempt < 5; attempt++) {
      orderNumber = makeOrderNumber()
      try {
        const [r] = await conn.query(
          `INSERT INTO orders_payments
           (order_number, user_id, customer_name, customer_email, customer_phone, address, apartment,
            city, region, postal_code, country, subtotal, shipping_fee, total, payment_method)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [orderNumber, req.user?.id ?? null, name, email, phone, address, apartment,
           city, region, postal, country, subtotal, SHIPPING_FEE, total, payment])
        orderId = r.insertId
        break
      } catch (err) {
        if (err.code !== 'ER_DUP_ENTRY' || !String(err.message).includes('uq_order_number')) throw err
      }
    }
    if (!orderId) throw new Error('Could not create a unique order number')

    for (const p of priced) {
      await conn.query(
        'INSERT INTO order_items (order_id, variant_id, quantity, unit_price) VALUES (?, ?, ?, ?)',
        [orderId, p.variantId, p.qty, p.price])
    }

    await conn.commit()
    const [order] = await loadOrders('WHERE order_id = ?', [orderId])
    res.status(201).json(order)
  } catch (err) {
    await conn.rollback().catch(() => {})
    next(err)
  } finally {
    conn.release()
  }
})

// GET /api/orders/mine — the logged-in customer's own orders
router.get('/mine', requireLogin, async (req, res, next) => {
  try {
    res.json(await loadOrders('WHERE user_id = ?', [req.user.id]))
  } catch (err) { next(err) }
})

// GET /api/orders — every order (admin only)
router.get('/', requireAdmin, async (req, res, next) => {
  try {
    res.json(await loadOrders('', []))
  } catch (err) { next(err) }
})

// GET /api/orders/:orderNumber — one order (owner, admin, or guest who has the number)
router.get('/:orderNumber', optionalAuth, async (req, res, next) => {
  try {
    if (!ORDER_NO_RE.test(req.params.orderNumber)) return res.status(404).json({ error: 'Order not found' })
    const [order] = await loadOrders('WHERE order_number = ?', [req.params.orderNumber])
    if (!order || !canAccess(order, req.user)) return res.status(404).json({ error: 'Order not found' })
    res.json(order)
  } catch (err) { next(err) }
})

// ---------------------------------------------------------------------------
// POST /api/orders/:orderNumber/proof — upload the payment screenshot (field name: "proof")
// ---------------------------------------------------------------------------
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 1 } })

// Check the real file bytes, not just what the browser claims
function detectImage(buf) {
  if (buf.length > 12 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg'
  if (buf.length > 12 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png'
  if (buf.length > 12 && buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP') return 'webp'
  return null
}

router.post('/:orderNumber/proof', optionalAuth, (req, res, next) => {
  upload.single('proof')(req, res, (err) => {
    if (err) {
      return res.status(400).json({
        error: err.code === 'LIMIT_FILE_SIZE' ? 'The image is too large (max 5 MB)' : 'Upload failed',
      })
    }
    next()
  })
}, async (req, res, next) => {
  try {
    if (!ORDER_NO_RE.test(req.params.orderNumber)) return res.status(404).json({ error: 'Order not found' })
    const [order] = await loadOrders('WHERE order_number = ?', [req.params.orderNumber])
    if (!order || !canAccess(order, req.user)) return res.status(404).json({ error: 'Order not found' })

    if (order.payment === 'cod') return res.status(400).json({ error: 'Cash on delivery orders need no payment proof' })
    if (order.status === 'Cancelled') return res.status(400).json({ error: 'This order was cancelled' })
    if (!['Unpaid', 'Rejected'].includes(order.paymentStatus))
      return res.status(400).json({ error: 'A payment screenshot was already submitted for this order' })

    if (!req.file) return res.status(400).json({ error: 'Please choose an image' })
    const ext = detectImage(req.file.buffer)
    if (!ext) return res.status(400).json({ error: 'Only JPG, PNG or WEBP images are allowed' })

    const fileName = `${crypto.randomBytes(16).toString('hex')}.${ext}` // random name, never the user's
    await fs.writeFile(PROOF_DIR + fileName, req.file.buffer)

    await pool.query(
      `UPDATE orders_payments SET proof_file_path = ?, payment_status = 'For Verification'
       WHERE order_number = ?`, [`uploads/proofs/${fileName}`, order.orderNumber])

    // Remove the previous (rejected) screenshot
    if (order.proofFilePath) {
      await fs.unlink(PROOF_DIR + order.proofFilePath.split('/').pop()).catch(() => {})
    }

    const [updated] = await loadOrders('WHERE order_number = ?', [order.orderNumber])
    res.json(updated)
  } catch (err) { next(err) }
})

// ---------------------------------------------------------------------------
// PATCH /api/orders/:orderNumber — admin changes order status and/or payment status
// Body: { status?, paymentStatus? }
// ---------------------------------------------------------------------------
router.patch('/:orderNumber', requireAdmin, async (req, res, next) => {
  const { status, paymentStatus } = req.body ?? {}
  if (status === undefined && paymentStatus === undefined)
    return res.status(400).json({ error: 'Nothing to update' })
  if (status !== undefined && !ORDER_STATUSES.includes(status))
    return res.status(400).json({ error: 'Invalid order status' })
  if (paymentStatus !== undefined && !PAYMENT_STATUSES.includes(paymentStatus))
    return res.status(400).json({ error: 'Invalid payment status' })
  if (!ORDER_NO_RE.test(req.params.orderNumber)) return res.status(404).json({ error: 'Order not found' })

  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()
    const [rows] = await conn.query(
      'SELECT order_id, order_status, payment_status, paid_at FROM orders_payments WHERE order_number = ? FOR UPDATE',
      [req.params.orderNumber])
    const o = rows[0]
    if (!o) { await conn.rollback(); return res.status(404).json({ error: 'Order not found' }) }

    if (o.order_status === 'Cancelled' && (status ?? 'Cancelled') !== 'Cancelled')
      { await conn.rollback(); return res.status(400).json({ error: 'A cancelled order cannot be reopened' }) }

    let newStatus = status ?? o.order_status
    const newPayment = paymentStatus ?? o.payment_status
    let paidAt = o.paid_at

    if (newPayment === 'Paid' && o.payment_status !== 'Paid') {
      paidAt = new Date()
      if (newStatus === 'Pending') newStatus = 'Paid' // confirming payment moves a Pending order to Paid
    }
    if (newPayment !== 'Paid') paidAt = null

    // Cancelling puts the phones back in stock (only once)
    if (newStatus === 'Cancelled' && o.order_status !== 'Cancelled') {
      await conn.query(
        `UPDATE product_variants v JOIN order_items i ON i.variant_id = v.variant_id
         SET v.stock_qty = v.stock_qty + i.quantity WHERE i.order_id = ?`, [o.order_id])
    }

    await conn.query(
      'UPDATE orders_payments SET order_status = ?, payment_status = ?, paid_at = ? WHERE order_id = ?',
      [newStatus, newPayment, paidAt, o.order_id])
    await conn.commit()

    const [order] = await loadOrders('WHERE order_id = ?', [o.order_id])
    res.json(order)
  } catch (err) {
    await conn.rollback().catch(() => {})
    next(err)
  } finally {
    conn.release()
  }
})

export default router