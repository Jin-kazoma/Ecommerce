// import { useState, Fragment } from 'react'
// import { ChevronDown, ChevronUp, Search, Check, X } from 'lucide-react'
// import {
//   getOrders, updateOrder, seedSampleOrders, paymentLabel,
//   ORDER_STATUSES, PAYMENT_STATUSES,
// } from '../../utils/orderStore'
// import { formatPrice } from '../../utils/formatPrice'
// import StatusBadge from '../../components/StatusBadge'

// const formatDate = (iso) =>
//   new Date(iso).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })

// function AdminOrders() {
//   const [orders, setOrders] = useState(getOrders())
//   const [filter, setFilter] = useState('All')
//   const [query, setQuery] = useState('')
//   const [openId, setOpenId] = useState(null)
//   const [zoomId, setZoomId] = useState(null)

//   const reload = () => setOrders(getOrders())

//   const change = (orderNumber, changes) => {
//     updateOrder(orderNumber, changes)
//     reload()
//   }

//   const changeStatus = (order, status) => change(order.orderNumber, { status })

//   // Confirming a payment also stamps paid_at and moves a Pending order to Paid
//   const changePayment = (order, paymentStatus) => {
//     const changes = { paymentStatus }
//     if (paymentStatus === 'Paid') {
//       changes.paidAt = new Date().toISOString()
//       if (order.status === 'Pending') changes.status = 'Paid'
//     }
//     change(order.orderNumber, changes)
//   }

//   const counts = { All: orders.length }
//   ORDER_STATUSES.forEach((s) => { counts[s] = orders.filter((o) => o.status === s).length })

//   const q = query.trim().toLowerCase()
//   const shown = orders.filter((o) => {
//     if (filter !== 'All' && o.status !== filter) return false
//     if (!q) return true
//     return (
//       o.orderNumber.toLowerCase().includes(q) ||
//       o.customer.name.toLowerCase().includes(q) ||
//       o.customer.email.toLowerCase().includes(q)
//     )
//   })

//   return (
//     <div className='ord-page ord-page--wide'>
//       <div className='ord-heading'>
//         <div>
//           <p className='label'>Admin</p>
//           <h2>Orders</h2>
//         </div>
//         <label className='ord-search'>
//           <Search size={16} strokeWidth={1.5} />
//           <input
//             type='search' placeholder='Search order no., name or email'
//             value={query} onChange={(e) => setQuery(e.target.value)}
//           />
//         </label>
//       </div>

//       <div className='ord-filters'>
//         {['All', ...ORDER_STATUSES].map((s) => (
//           <button
//             key={s} type='button'
//             className={filter === s ? 'ord-filter active' : 'ord-filter'}
//             onClick={() => setFilter(s)}
//           >
//             {s} <span>{counts[s]}</span>
//           </button>
//         ))}
//       </div>

//       {orders.length === 0 ? (
//         <div className='ord-empty'>
//           <h3>No orders yet</h3>
//           <p className='muted'>Orders placed at checkout will appear here.</p>
//           <button type='button' className='btn' onClick={() => { seedSampleOrders(); reload() }}>
//             Load sample orders (testing only)
//           </button>
//         </div>
//       ) : shown.length === 0 ? (
//         <div className='ord-empty'><p className='muted'>No orders match your search.</p></div>
//       ) : (
//         <div className='ord-tablewrap'>
//           <table className='ord-table'>
//             <thead>
//               <tr>
//                 <th>Order</th><th>Date</th><th>Customer</th><th>Total</th>
//                 <th>Payment</th><th>Status</th><th aria-label='Details' />
//               </tr>
//             </thead>
//             <tbody>
//               {shown.map((o) => {
//                 const open = openId === o.orderNumber
//                 return (
//                   <Fragment key={o.orderNumber}>
//                     <tr className={open ? 'is-open' : ''}>
//                       <td className='ord-strong'>{o.orderNumber}</td>
//                       <td>{formatDate(o.placedAt)}</td>
//                       <td>{o.customer.name}<span className='small muted ord-block'>{o.customer.email}</span></td>
//                       <td>{formatPrice(o.total)}</td>
//                       <td>{paymentLabel(o.payment)}<span className='ord-block'><StatusBadge value={o.paymentStatus} /></span></td>
//                       <td>
//                         <div className='ord-select'>
//                           <select
//                             value={o.status} aria-label={`Status of ${o.orderNumber}`}
//                             onChange={(e) => changeStatus(o, e.target.value)}
//                           >
//                             {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
//                           </select>
//                           <ChevronDown size={14} strokeWidth={1.5} />
//                         </div>
//                       </td>
//                       <td>
//                         <button
//                           type='button' className='ord-iconbtn' aria-label={open ? 'Hide details' : 'Show details'}
//                           onClick={() => setOpenId(open ? null : o.orderNumber)}
//                         >
//                           {open ? <ChevronUp size={18} strokeWidth={1.5} /> : <ChevronDown size={18} strokeWidth={1.5} />}
//                         </button>
//                       </td>
//                     </tr>

//                     {open && (
//                       <tr className='ord-detail'>
//                         <td colSpan={7}>
//                           <div className='ord-detail__grid'>
//                             <div>
//                               <p className='small muted'>Items</p>
//                               {o.items.map((item) => (
//                                 <p key={item.key} className='ord-detail__line'>
//                                   <span>{item.quantity} × {item.name}
//                                     <span className='small muted'> · {item.color}{item.variantLabel ? ` · ${item.variantLabel}` : ''}</span>
//                                   </span>
//                                   <span>{formatPrice(item.price * item.quantity)}</span>
//                                 </p>
//                               ))}
//                               {o.shipping ? (
//                                 <p className='ord-detail__line'><span className='muted'>Shipping</span><span>{formatPrice(o.shipping)}</span></p>
//                               ) : null}
//                             </div>

//                             <div>
//                               <p className='small muted'>Delivery</p>
//                               <p>{o.customer.name}</p>
//                               <p>{o.customer.address}{o.customer.apartment ? `, ${o.customer.apartment}` : ''}</p>
//                               <p>{o.customer.city}, {o.customer.region} {o.customer.postal}</p>
//                               <p className='muted'>{o.customer.phone}</p>
//                             </div>

//                             <div>
//                               <p className='small muted'>Payment · {paymentLabel(o.payment)}</p>
//                               <div className='ord-select'>
//                                 <select
//                                   value={o.paymentStatus} aria-label={`Payment status of ${o.orderNumber}`}
//                                   onChange={(e) => changePayment(o, e.target.value)}
//                                 >
//                                   {PAYMENT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
//                                 </select>
//                                 <ChevronDown size={14} strokeWidth={1.5} />
//                               </div>
//                               {o.paidAt && <p className='small muted'>Paid on {formatDate(o.paidAt)}</p>}
//                                                             {o.proofFilePath && (
//                                 <img
//                                   src={o.proofFilePath} alt='Payment screenshot'
//                                   className={zoomId === o.orderNumber ? 'ord-proof ord-proof--big' : 'ord-proof'}
//                                   onClick={() => setZoomId(zoomId === o.orderNumber ? null : o.orderNumber)}
//                                   title='Click to enlarge'
//                                 />
//                               )}
//                               {o.paymentStatus === 'For Verification' && (
//                                 <div className='ord-actions'>
//                                   <button type='button' className='btn btn-primary' onClick={() => changePayment(o, 'Paid')}>
//                                     <Check size={16} strokeWidth={1.5} /> Confirm payment
//                                   </button>
//                                   <button type='button' className='btn' onClick={() => changePayment(o, 'Rejected')}>
//                                     <X size={16} strokeWidth={1.5} /> Reject
//                                   </button>
//                                 </div>
//                               )}
//                             </div>
//                           </div>
//                         </td>
//                       </tr>
//                     )}
//                   </Fragment>
//                 )
//               })}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   )
// }

// export default AdminOrders




import { useState, useEffect, Fragment } from 'react'
import { ChevronDown, ChevronUp, Search, Check, X, RefreshCw } from 'lucide-react'
import { getOrders, updateOrder, paymentLabel, ORDER_STATUSES, PAYMENT_STATUSES } from '../../utils/orderStore'
import { fileUrl } from '../../utils/api'
import { formatPrice } from '../../utils/formatPrice'
import StatusBadge from '../../components/StatusBadge'

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })

function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [savingNo, setSavingNo] = useState(null)
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState(null)
  const [zoomId, setZoomId] = useState(null)

  const load = async () => {
    setError('')
    try {
      setOrders(await getOrders())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  // The server does the work (paid date, Pending -> Paid, putting stock back on cancel)
  // and sends the updated order back.
  const change = async (orderNumber, changes) => {
    setError('')
    setSavingNo(orderNumber)
    try {
      const updated = await updateOrder(orderNumber, changes)
      setOrders((list) => list.map((o) => (o.orderNumber === orderNumber ? updated : o)))
    } catch (err) {
      setError(err.message)
    } finally {
      setSavingNo(null)
    }
  }

  const changeStatus = (order, status) => change(order.orderNumber, { status })
  const changePayment = (order, paymentStatus) => change(order.orderNumber, { paymentStatus })

  const counts = { All: orders.length }
  ORDER_STATUSES.forEach((s) => { counts[s] = orders.filter((o) => o.status === s).length })

  const q = query.trim().toLowerCase()
  const shown = orders.filter((o) => {
    if (filter !== 'All' && o.status !== filter) return false
    if (!q) return true
    return (
      o.orderNumber.toLowerCase().includes(q) ||
      o.customer.name.toLowerCase().includes(q) ||
      o.customer.email.toLowerCase().includes(q)
    )
  })

  return (
    <div className='ord-page ord-page--wide'>
        <div className='ord-heading'>
          <div>
            <p className='label'>Admin</p>
            <h2>Orders</h2>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <label className='ord-search'>
              <Search size={16} strokeWidth={1.5} />
              <input
                type='search' placeholder='Search order no., name or email'
                value={query} onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <button type='button' className='btn' onClick={load}>
              <RefreshCw size={16} strokeWidth={1.5} /> Refresh
            </button>
          </div>
        </div>

        {error && <p className='form-error' role='alert'>{error}</p>}

        <div className='ord-filters'>
          {['All', ...ORDER_STATUSES].map((s) => (
            <button
              key={s} type='button'
              className={filter === s ? 'ord-filter active' : 'ord-filter'}
              onClick={() => setFilter(s)}
            >
              {s} <span>{counts[s]}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className='ord-empty'><p className='muted'>Loading orders…</p></div>
        ) : orders.length === 0 ? (
          <div className='ord-empty'>
            <h3>No orders yet</h3>
            <p className='muted'>Orders placed at checkout will appear here.</p>
          </div>
        ) : shown.length === 0 ? (
          <div className='ord-empty'><p className='muted'>No orders match your search.</p></div>
        ) : (
          <div className='ord-tablewrap'>
            <table className='ord-table'>
              <thead>
                <tr>
                  <th>Order</th><th>Date</th><th>Customer</th><th>Total</th>
                  <th>Payment</th><th>Status</th><th aria-label='Details' />
                </tr>
              </thead>
              <tbody>
                {shown.map((o) => {
                  const open = openId === o.orderNumber
                  const saving = savingNo === o.orderNumber
                  return (
                    <Fragment key={o.orderNumber}>
                      <tr className={open ? 'is-open' : ''}>
                        <td className='ord-strong'>{o.orderNumber}</td>
                        <td>{formatDate(o.placedAt)}</td>
                        <td>{o.customer.name}<span className='small muted ord-block'>{o.customer.email}</span></td>
                        <td>{formatPrice(o.total)}</td>
                        <td>{paymentLabel(o.payment)}<span className='ord-block'><StatusBadge value={o.paymentStatus} /></span></td>
                        <td>
                          <div className='ord-select'>
                            <select
                              value={o.status} aria-label={`Status of ${o.orderNumber}`} disabled={saving}
                              onChange={(e) => changeStatus(o, e.target.value)}
                            >
                              {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                            </select>
                            <ChevronDown size={14} strokeWidth={1.5} />
                          </div>
                        </td>
                        <td>
                          <button
                            type='button' className='ord-iconbtn' aria-label={open ? 'Hide details' : 'Show details'}
                            onClick={() => setOpenId(open ? null : o.orderNumber)}
                          >
                            {open ? <ChevronUp size={18} strokeWidth={1.5} /> : <ChevronDown size={18} strokeWidth={1.5} />}
                          </button>
                        </td>
                      </tr>

                      {open && (
                        <tr className='ord-detail'>
                          <td colSpan={7}>
                            <div className='ord-detail__grid'>
                              <div>
                                <p className='small muted'>Items</p>
                                {o.items.map((item) => (
                                  <p key={item.key} className='ord-detail__line'>
                                    <span>{item.quantity} × {item.name}
                                      <span className='small muted'> · {item.color}{item.variantLabel ? ` · ${item.variantLabel}` : ''}</span>
                                    </span>
                                    <span>{formatPrice(item.price * item.quantity)}</span>
                                  </p>
                                ))}
                                {o.shipping ? (
                                  <p className='ord-detail__line'><span className='muted'>Shipping</span><span>{formatPrice(o.shipping)}</span></p>
                                ) : null}
                              </div>

                              <div>
                                <p className='small muted'>Delivery</p>
                                <p>{o.customer.name}</p>
                                <p>{o.customer.address}{o.customer.apartment ? `, ${o.customer.apartment}` : ''}</p>
                                <p>{o.customer.city}, {o.customer.region} {o.customer.postal}</p>
                                <p className='muted'>{o.customer.phone}</p>
                              </div>

                              <div>
                                <p className='small muted'>Payment · {paymentLabel(o.payment)}</p>
                                <div className='ord-select'>
                                  <select
                                    value={o.paymentStatus} aria-label={`Payment status of ${o.orderNumber}`} disabled={saving}
                                    onChange={(e) => changePayment(o, e.target.value)}
                                  >
                                    {PAYMENT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                                  </select>
                                  <ChevronDown size={14} strokeWidth={1.5} />
                                </div>
                                {o.paidAt && <p className='small muted'>Paid on {formatDate(o.paidAt)}</p>}
                                {o.proofFilePath && (
                                  <img
                                    src={fileUrl(o.proofFilePath)} alt='Payment screenshot'
                                    className={zoomId === o.orderNumber ? 'ord-proof ord-proof--big' : 'ord-proof'}
                                    onClick={() => setZoomId(zoomId === o.orderNumber ? null : o.orderNumber)}
                                    title='Click to enlarge'
                                  />
                                )}
                                {o.paymentStatus === 'For Verification' && (
                                  <div className='ord-actions'>
                                    <button type='button' className='btn btn-primary' disabled={saving} onClick={() => changePayment(o, 'Paid')}>
                                      <Check size={16} strokeWidth={1.5} /> Confirm payment
                                    </button>
                                    <button type='button' className='btn' disabled={saving} onClick={() => changePayment(o, 'Rejected')}>
                                      <X size={16} strokeWidth={1.5} /> Reject
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
    </div>
  )
}

export default AdminOrders