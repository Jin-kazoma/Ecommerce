// import { useState } from 'react'
// import { Link } from 'react-router-dom'
// import { PackageOpen } from 'lucide-react'
// import { getUser } from '../utils/auth'
// import { getOrdersForUser, paymentLabel } from '../utils/orderStore'
// import { formatPrice } from '../utils/formatPrice'
// import StatusBadge from '../components/StatusBadge'
// import ProofUpload from '../components/ProofUpload'

// const formatDate = (iso) =>
//   new Date(iso).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })

// function MyOrders() {
//   const user = getUser()
//   const [orders, setOrders] = useState(getOrdersForUser(user))
//   const reload = () => setOrders(getOrdersForUser(user))

//   return (
//     <section className='ord-page'>
//       <div className='ord-heading'>
//         <div>
//           <p className='label'>Your account</p>
//           <h2>My orders</h2>
//         </div>
//         {user && <p className='small muted'>Signed in as {user.email}</p>}
//       </div>

//       {orders.length === 0 ? (
//         <div className='ord-empty'>
//           <PackageOpen size={32} strokeWidth={1.5} />
//           <h3>No orders yet</h3>
//           <p className='muted'>When you place an order, it will show up here with its status.</p>
//           <Link to='/shop' className='btn btn-primary'>Start shopping</Link>
//         </div>
//       ) : (
//         <div className='ord-list'>
//           {orders.map((order) => (
//             <article key={order.orderNumber} className='ord-card'>
//               <header className='ord-card__head'>
//                 <div>
//                   <p className='ord-card__number'>{order.orderNumber}</p>
//                   <p className='small muted'>Placed on {formatDate(order.placedAt)}</p>
//                 </div>
//                 <StatusBadge value={order.status} />
//               </header>

//               <div className='ord-card__items'>
//                 {order.items.map((item) => (
//                   <div key={item.key} className='ord-item'>
//                     <div>
//                       <p className='ord-item__name'>{item.name}</p>
//                       <p className='small muted'>
//                         {item.color}{item.variantLabel ? ` · ${item.variantLabel}` : ''} · Qty {item.quantity}
//                       </p>
//                     </div>
//                     <p>{formatPrice(item.price * item.quantity)}</p>
//                   </div>
//                 ))}
//               </div>

//               <ProofUpload orderNumber={order.orderNumber} onUploaded={reload} />

//               <footer className='ord-card__foot'>
//                 <div>
//                   <p className='small muted'>Payment</p>
//                   <p>{paymentLabel(order.payment)} <StatusBadge value={order.paymentStatus} /></p>
//                 </div>
//                 <div>
//                   <p className='small muted'>Deliver to</p>
//                   <p>{order.customer.address}, {order.customer.city}</p>
//                 </div>
//                 <div className='ord-card__total'>
//                   <p className='small muted'>Total</p>
//                   <p>{formatPrice(order.total)}</p>
//                 </div>
//               </footer>
//             </article>
//           ))}
//         </div>
//       )}
//     </section>
//   )
// }

// export default MyOrders


import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PackageOpen } from 'lucide-react'
import { getUser } from '../utils/auth'
import { getMyOrders, paymentLabel } from '../utils/orderStore'
import { formatPrice } from '../utils/formatPrice'
import StatusBadge from '../components/StatusBadge'
import ProofUpload from '../components/ProofUpload'

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })

function MyOrders() {
  const user = getUser()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    try {
      setOrders(await getMyOrders())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <section className='ord-page'>
      <div className='ord-heading'>
        <div>
          <p className='label'>Your account</p>
          <h2>My orders</h2>
        </div>
        {user && <p className='small muted'>Signed in as {user.email}</p>}
      </div>

      {error && <p className='form-error' role='alert'>{error}</p>}

      {loading ? (
        <div className='ord-empty'><p className='muted'>Loading your orders…</p></div>
      ) : orders.length === 0 ? (
        <div className='ord-empty'>
          <PackageOpen size={32} strokeWidth={1.5} />
          <h3>No orders yet</h3>
          <p className='muted'>When you place an order, it will show up here with its status.</p>
          <Link to='/shop' className='btn btn-primary'>Start shopping</Link>
        </div>
      ) : (
        <div className='ord-list'>
          {orders.map((order) => (
            <article key={order.orderNumber} className='ord-card'>
              <header className='ord-card__head'>
                <div>
                  <p className='ord-card__number'>{order.orderNumber}</p>
                  <p className='small muted'>Placed on {formatDate(order.placedAt)}</p>
                </div>
                <StatusBadge value={order.status} />
              </header>

              <div className='ord-card__items'>
                {order.items.map((item) => (
                  <div key={item.key} className='ord-item'>
                    <div>
                      <p className='ord-item__name'>{item.name}</p>
                      <p className='small muted'>
                        {item.color}{item.variantLabel ? ` · ${item.variantLabel}` : ''} · Qty {item.quantity}
                      </p>
                    </div>
                    <p>{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              <ProofUpload order={order} onUploaded={load} />

              <footer className='ord-card__foot'>
                <div>
                  <p className='small muted'>Payment</p>
                  <p>{paymentLabel(order.payment)} <StatusBadge value={order.paymentStatus} /></p>
                </div>
                <div>
                  <p className='small muted'>Deliver to</p>
                  <p>{order.customer.address}, {order.customer.city}</p>
                </div>
                <div className='ord-card__total'>
                  <p className='small muted'>Total</p>
                  <p>{formatPrice(order.total)}</p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default MyOrders