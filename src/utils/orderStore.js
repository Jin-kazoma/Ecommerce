// // Temporary order storage (browser localStorage).
// // Every function here becomes a fetch() call to the Express API later,
// // so the pages that use them do not have to change.
// const KEY = 'mobosen_orders'

// // Same values as the ENUMs in the orders_payments table
// export const ORDER_STATUSES = ['Pending', 'Paid', 'Shipped', 'Delivered', 'Cancelled']
// export const PAYMENT_STATUSES = ['Unpaid', 'For Verification', 'Paid', 'Rejected']

// const METHOD_LABELS = { cod: 'COD', ewallet: 'GCash', gcash: 'GCash', bank: 'Bank Transfer' }
// export const paymentLabel = (value) => METHOD_LABELS[value] || value

// function read() {
//   try {
//     return JSON.parse(localStorage.getItem(KEY)) || []
//   } catch {
//     return []
//   }
// }

// function write(orders) {
//   try {
//     localStorage.setItem(KEY, JSON.stringify(orders))
//   } catch {
//     /* storage blocked, ignore */
//   }
// }

// const newestFirst = (a, b) => new Date(b.placedAt) - new Date(a.placedAt)

// // GET /api/orders  (admin)
// export function getOrders() {
//   return read().sort(newestFirst)
// }

// // GET /api/orders/mine  (customer)
// export function getOrdersForUser(user) {
//   if (!user) return []
//   return read()
//     .filter((o) => (o.userId && o.userId === user.id) || (o.customer && o.customer.email === user.email))
//     .sort(newestFirst)
// }

// // POST /api/orders
// export function saveOrder(order, user) {
//   const record = {
//     ...order,
//     userId: user ? user.id : null, // null = guest checkout
//     status: 'Pending',
//     paymentStatus: 'Unpaid',
//     paidAt: null,
//   }
//   write([...read(), record])
//   return record
// }

// // PATCH /api/orders/:orderNumber  (admin)
// export function updateOrder(orderNumber, changes) {
//   write(read().map((o) => (o.orderNumber === orderNumber ? { ...o, ...changes } : o)))
// }

// // GET /api/orders/:orderNumber
// export function getOrder(orderNumber) {
//   return read().find((o) => o.orderNumber === orderNumber) || null
// }

// // POST /api/orders/:orderNumber/proof  (the file goes to the uploads folder, its path is saved)
// // Here the screenshot is stored as a small picture inside localStorage, only for testing.
// export function attachProof(orderNumber, proofFilePath, proofName) {
//   updateOrder(orderNumber, { proofFilePath, proofName, paymentStatus: 'For Verification' })
// }

// // For testing only: fills the admin page with a few orders
// export function seedSampleOrders() {
//   const day = 86400000
//   const phone = (name, color, variantLabel, romType, price) => ({ key: name + color + variantLabel, name, color, variantLabel, romType, price })
//   const person = (first, last, email, city) => ({
//     firstName: first, lastName: last, name: `${first} ${last}`, email, phone: '0917 555 0101',
//     address: '12 Rizal St.', city, region: 'Metro Manila', postal: '1100', country: 'Philippines',
//   })
//   const samples = [
//     { orderNumber: 'MB-482913', ago: 0.2, items: [{ ...phone('Xiaomi 14T Pro', 'Black', '12GB + 512GB', 'China ROM', 32990), quantity: 1 }], payment: 'gcash', customer: person('Ana', 'Reyes', 'ana@example.com', 'Quezon City'), status: 'Pending', paymentStatus: 'For Verification' },
//     { orderNumber: 'MB-731094', ago: 1.5, items: [{ ...phone('Redmi Note 13 Pro', 'Silver', '8GB + 256GB', 'China ROM', 13990), quantity: 2 }], payment: 'cod', customer: person('Mark', 'Santos', 'mark@example.com', 'Cebu City'), status: 'Pending', paymentStatus: 'Unpaid' },
//     { orderNumber: 'MB-190552', ago: 3, items: [{ ...phone('iQOO 12', 'White', '16GB + 512GB', 'China ROM', 37990), quantity: 1 }, { ...phone('Realme GT 6', 'Green', '12GB + 256GB', 'Global ROM', 24990), quantity: 1 }], payment: 'bank', customer: person('Liza', 'Cruz', 'liza@example.com', 'Davao City'), status: 'Shipped', paymentStatus: 'Paid' },
//     { orderNumber: 'MB-665210', ago: 6, items: [{ ...phone('Poco F6', 'Black', '8GB + 256GB', 'China ROM', 18990), quantity: 1 }], payment: 'cod', customer: person('Ben', 'Lim', 'ben@example.com', 'Makati'), status: 'Delivered', paymentStatus: 'Paid' },
//     { orderNumber: 'MB-308871', ago: 8, items: [{ ...phone('Redmi 13C', 'Blue', '4GB + 128GB', 'China ROM', 5990), quantity: 1 }], payment: 'gcash', customer: person('Joy', 'Tan', 'joy@example.com', 'Pasig'), status: 'Cancelled', paymentStatus: 'Rejected' },
//   ].map((s) => {
//     const subtotal = s.items.reduce((sum, i) => sum + i.price * i.quantity, 0)
//     return {
//       orderNumber: s.orderNumber,
//       placedAt: new Date(Date.now() - s.ago * day).toISOString(),
//       items: s.items, shipping: 150, total: subtotal + 150,
//       payment: s.payment, customer: s.customer, userId: null,
//       status: s.status, paymentStatus: s.paymentStatus,
//       paidAt: s.paymentStatus === 'Paid' ? new Date(Date.now() - s.ago * day).toISOString() : null,
//     }
//   })
//   const have = new Set(read().map((o) => o.orderNumber))
//   write([...read(), ...samples.filter((s) => !have.has(s.orderNumber))])
// }


// Orders now live in the MySQL database. These functions call the Express API.
// (They keep the same names the pages already use.)
import { apiFetch } from './api'

// Same values as the ENUMs in the orders_payments table
export const ORDER_STATUSES = ['Pending', 'Paid', 'Shipped', 'Delivered', 'Cancelled']
export const PAYMENT_STATUSES = ['Unpaid', 'For Verification', 'Paid', 'Rejected']

const METHOD_LABELS = { cod: 'COD', ewallet: 'GCash', gcash: 'GCash', bank: 'Bank Transfer' }
export const paymentLabel = (value) => METHOD_LABELS[value] || value

// GET /api/orders  (admin: every order)
export const getOrders = () => apiFetch('/api/orders')

// GET /api/orders/mine  (customer: own orders)
export const getMyOrders = () => apiFetch('/api/orders/mine')

// GET /api/orders/:orderNumber
export const getOrder = (orderNumber) => apiFetch(`/api/orders/${orderNumber}`)

// PATCH /api/orders/:orderNumber  (admin) changes = { status } or { paymentStatus }
export const updateOrder = (orderNumber, changes) =>
  apiFetch(`/api/orders/${orderNumber}`, { method: 'PATCH', body: changes })

// POST /api/orders/:orderNumber/proof  (the payment screenshot, sent as a real file)
export function uploadProof(orderNumber, file) {
  const formData = new FormData()
  formData.append('proof', file, 'proof.jpg')
  return apiFetch(`/api/orders/${orderNumber}/proof`, { method: 'POST', formData })
}