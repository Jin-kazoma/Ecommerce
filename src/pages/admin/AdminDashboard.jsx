// import { useState } from 'react'
// import { Link } from 'react-router-dom'
// import { Plus, ArrowRight } from 'lucide-react'
// import { products } from '../../data/products'
// import { getOrders, seedSampleOrders, paymentLabel, ORDER_STATUSES } from '../../utils/orderStore'
// import { formatPrice } from '../../utils/formatPrice'
// import StatusBadge from '../../components/StatusBadge'
// import { BarChart, HBars } from '../../components/admin/Charts'

// const dayKey = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`

// function AdminDashboard() {
//   const [orders, setOrders] = useState(getOrders())
//   const [range, setRange] = useState(7) // days shown in the sales chart

//   // Cancelled orders do not count as sales
//   const sales = orders.filter((o) => o.status !== 'Cancelled')
//   const totalSales = sales.reduce((sum, o) => sum + o.total, 0)
//   const toVerify = orders.filter((o) => o.paymentStatus === 'For Verification').length
//   const pending = orders.filter((o) => o.status === 'Pending').length
//   const soldOut = products.filter((p) => p.soldOut).length

//   // Sales per day for the chart
//   const days = []
//   for (let i = range - 1; i >= 0; i--) {
//     const d = new Date()
//     d.setHours(0, 0, 0, 0)
//     d.setDate(d.getDate() - i)
//     days.push({ key: dayKey(d), label: d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' }), value: 0 })
//   }
//   sales.forEach((o) => {
//     const slot = days.find((d) => d.key === dayKey(new Date(o.placedAt)))
//     if (slot) slot.value += o.total
//   })
//   const rangeTotal = days.reduce((sum, d) => sum + d.value, 0)

//   // Orders by status
//   const byStatus = ORDER_STATUSES.map((s) => ({ label: s, value: orders.filter((o) => o.status === s).length }))

//   // Top selling phones (by units)
//   const units = {}
//   sales.forEach((o) => o.items.forEach((i) => { units[i.name] = (units[i.name] || 0) + i.quantity }))
//   const topSellers = Object.entries(units)
//     .map(([label, value]) => ({ label, value }))
//     .sort((a, b) => b.value - a.value)
//     .slice(0, 5)

//   const recent = orders.slice(0, 5)

//   const stats = [
//     { label: 'Total sales', value: formatPrice(totalSales), note: 'Without cancelled orders' },
//     { label: 'Orders', value: orders.length, note: `${pending} pending` },
//     { label: 'Payments to verify', value: toVerify, note: toVerify ? 'Needs your action' : 'All clear', link: toVerify ? '/admin/orders' : null },
//     { label: 'Phones', value: products.length, note: `${soldOut} sold out` },
//   ]

//   return (
//     <div className='adm-page'>
//       <div className='adm-heading'>
//         <div>
//           <p className='label'>Admin</p>
//           <h2>Dashboard</h2>
//         </div>
//         <Link to='/admin/products/new' className='btn btn-primary adm-addbtn'>
//           <Plus size={18} strokeWidth={1.5} /> Add phone
//         </Link>
//       </div>

//       <div className='adm-stats'>
//         {stats.map((s) => {
//           const card = (
//             <>
//               <p className='small muted'>{s.label}</p>
//               <p className='adm-stat__value'>{s.value}</p>
//               <p className='small muted'>{s.note}</p>
//             </>
//           )
//           return s.link
//             ? <Link key={s.label} to={s.link} className='adm-stat adm-stat--link'>{card}</Link>
//             : <div key={s.label} className='adm-stat'>{card}</div>
//         })}
//       </div>

//       {orders.length === 0 && (
//         <div className='adm-panel adm-empty'>
//           <h3>No orders yet</h3>
//           <p className='muted'>Charts fill up once customers place orders at checkout.</p>
//           <button type='button' className='btn' onClick={() => { seedSampleOrders(); setOrders(getOrders()) }}>
//             Load sample orders (testing only)
//           </button>
//         </div>
//       )}

//       <div className='adm-grid2'>
//         <section className='adm-panel adm-panel--wide'>
//           <div className='adm-panel__head'>
//             <div>
//               <h3>Sales</h3>
//               <p className='small muted'>{formatPrice(rangeTotal)} in the last {range} days</p>
//             </div>
//             <div className='adm-toggle'>
//               {[7, 30].map((r) => (
//                 <button key={r} type='button' className={range === r ? 'active' : ''} onClick={() => setRange(r)}>
//                   {r} days
//                 </button>
//               ))}
//             </div>
//           </div>
//           <BarChart data={days} labelEvery={range === 7 ? 1 : 5} />
//         </section>

//         <section className='adm-panel'>
//           <h3>Orders by status</h3>
//           <HBars data={byStatus} />
//         </section>

//         <section className='adm-panel'>
//           <h3>Top selling phones</h3>
//           {topSellers.length === 0
//             ? <p className='muted small'>No sales yet.</p>
//             : <HBars data={topSellers} format={(v) => `${v} sold`} />}
//         </section>
//       </div>

//       <section className='adm-panel'>
//         <div className='adm-panel__head'>
//           <h3>Recent orders</h3>
//           <Link to='/admin/orders' className='small accent-link adm-viewall'>View all orders <ArrowRight size={14} strokeWidth={1.5} /></Link>
//         </div>
//         {recent.length === 0 ? (
//           <p className='muted small'>No orders yet.</p>
//         ) : (
//           <div className='adm-recent'>
//             {recent.map((o) => (
//               <div key={o.orderNumber} className='adm-recent__row'>
//                 <div>
//                   <p className='ord-strong'>{o.orderNumber}</p>
//                   <p className='small muted'>{o.customer.name}</p>
//                 </div>
//                 <p className='small muted adm-hide-sm'>{paymentLabel(o.payment)}</p>
//                 <StatusBadge value={o.status} />
//                 <p className='adm-recent__total'>{formatPrice(o.total)}</p>
//               </div>
//             ))}
//           </div>
//         )}
//       </section>
//     </div>
//   )
// }

// export default AdminDashboard


import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, ArrowRight } from 'lucide-react'
import { getOrders, paymentLabel, ORDER_STATUSES } from '../../utils/orderStore'
import { apiFetch } from '../../utils/api'
import { formatPrice } from '../../utils/formatPrice'
import StatusBadge from '../../components/StatusBadge'
import { BarChart, HBars } from '../../components/admin/Charts'

const dayKey = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`

function AdminDashboard() {
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [error, setError] = useState('')
  const [range, setRange] = useState(7) // days shown in the sales chart

  useEffect(() => {
    // Orders need the admin login; the phone list is public
    Promise.all([getOrders(), apiFetch('/api/products').catch(() => [])])
      .then(([o, p]) => {
        setOrders(o)
        setProducts(p)
      })
      .catch((err) => setError(err.message))
  }, [])

  // Cancelled orders do not count as sales
  const sales = orders.filter((o) => o.status !== 'Cancelled')
  const totalSales = sales.reduce((sum, o) => sum + o.total, 0)
  const toVerify = orders.filter((o) => o.paymentStatus === 'For Verification').length
  const pending = orders.filter((o) => o.status === 'Pending').length
  const soldOut = products.filter((p) => p.total_stock === 0).length

  // Sales per day for the chart
  const days = []
  for (let i = range - 1; i >= 0; i--) {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    d.setDate(d.getDate() - i)
    days.push({ key: dayKey(d), label: d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' }), value: 0 })
  }
  sales.forEach((o) => {
    const slot = days.find((d) => d.key === dayKey(new Date(o.placedAt)))
    if (slot) slot.value += o.total
  })
  const rangeTotal = days.reduce((sum, d) => sum + d.value, 0)

  // Orders by status
  const byStatus = ORDER_STATUSES.map((s) => ({ label: s, value: orders.filter((o) => o.status === s).length }))

  // Top selling phones (by units)
  const units = {}
  sales.forEach((o) => o.items.forEach((i) => { units[i.name] = (units[i.name] || 0) + i.quantity }))
  const topSellers = Object.entries(units)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)

  const recent = orders.slice(0, 5)

  const stats = [
    { label: 'Total sales', value: formatPrice(totalSales), note: 'Without cancelled orders' },
    { label: 'Orders', value: orders.length, note: `${pending} pending` },
    { label: 'Payments to verify', value: toVerify, note: toVerify ? 'Needs your action' : 'All clear', link: toVerify ? '/admin/orders' : null },
    { label: 'Phones', value: products.length, note: `${soldOut} sold out` },
  ]

  return (
    <div className='adm-page'>
      <div className='adm-heading'>
        <div>
          <p className='label'>Admin</p>
          <h2>Dashboard</h2>
        </div>
        <Link to='/admin/products/new' className='btn btn-primary adm-addbtn'>
          <Plus size={18} strokeWidth={1.5} /> Add phone
        </Link>
      </div>

      <div className='adm-stats'>
        {stats.map((s) => {
          const card = (
            <>
              <p className='small muted'>{s.label}</p>
              <p className='adm-stat__value'>{s.value}</p>
              <p className='small muted'>{s.note}</p>
            </>
          )
          return s.link
            ? <Link key={s.label} to={s.link} className='adm-stat adm-stat--link'>{card}</Link>
            : <div key={s.label} className='adm-stat'>{card}</div>
        })}
      </div>

      {error && <p className='form-error' role='alert'>{error}</p>}

      {!error && orders.length === 0 && (
        <div className='adm-panel adm-empty'>
          <h3>No orders yet</h3>
          <p className='muted'>Charts fill up once customers place orders at checkout.</p>
        </div>
      )}

      <div className='adm-grid2'>
        <section className='adm-panel adm-panel--wide'>
          <div className='adm-panel__head'>
            <div>
              <h3>Sales</h3>
              <p className='small muted'>{formatPrice(rangeTotal)} in the last {range} days</p>
            </div>
            <div className='adm-toggle'>
              {[7, 30].map((r) => (
                <button key={r} type='button' className={range === r ? 'active' : ''} onClick={() => setRange(r)}>
                  {r} days
                </button>
              ))}
            </div>
          </div>
          <BarChart data={days} labelEvery={range === 7 ? 1 : 5} />
        </section>

        <section className='adm-panel'>
          <h3>Orders by status</h3>
          <HBars data={byStatus} />
        </section>

        <section className='adm-panel'>
          <h3>Top selling phones</h3>
          {topSellers.length === 0
            ? <p className='muted small'>No sales yet.</p>
            : <HBars data={topSellers} format={(v) => `${v} sold`} />}
        </section>
      </div>

      <section className='adm-panel'>
        <div className='adm-panel__head'>
          <h3>Recent orders</h3>
          <Link to='/admin/orders' className='small accent-link adm-viewall'>View all orders <ArrowRight size={14} strokeWidth={1.5} /></Link>
        </div>
        {recent.length === 0 ? (
          <p className='muted small'>No orders yet.</p>
        ) : (
          <div className='adm-recent'>
            {recent.map((o) => (
              <div key={o.orderNumber} className='adm-recent__row'>
                <div>
                  <p className='ord-strong'>{o.orderNumber}</p>
                  <p className='small muted'>{o.customer.name}</p>
                </div>
                <p className='small muted adm-hide-sm'>{paymentLabel(o.payment)}</p>
                <StatusBadge value={o.status} />
                <p className='adm-recent__total'>{formatPrice(o.total)}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default AdminDashboard