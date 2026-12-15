// import { Link, Navigate, useLocation } from 'react-router-dom'

// function OrderConfirmation() {
//   const { state } = useLocation()

//   if (!state) return <Navigate to='/' replace />

//   return (
//     <section className='confirmation'>
//       <div className='check'>✓</div>
//       <h2>Thank you for your order</h2>
//       <p>Order number: <strong>{state.orderNumber}</strong></p>
//       <p>A confirmation will be sent to {state.customer.email}.</p>

//       <div className='summary'>
//         {state.items.map((item) => (
//           <div key={item.key} className='summary-row'>
//             <span>{item.name} ({item.color}) x {item.quantity}</span>
//             <span>₱{item.price * item.quantity}</span>
//           </div>
//         ))}
//         <div className='summary-row total'>
//           <strong>Total</strong>
//           <strong>₱{state.total}</strong>
//         </div>
//       </div>

//       <Link to='/shop' className='btn'>Continue shopping</Link>
//     </section>
//   )
// }

// export default OrderConfirmation

import { Link, Navigate, useLocation } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import { formatPrice } from '../utils/formatPrice'
import ProofUpload from '../components/ProofUpload'

const paymentInfo = {
  cod: {
    label: 'Cash on delivery',
    headline: (total) => `Have ${formatPrice(total)} ready on arrival.`,
    note: 'We’ll confirm delivery timing by email and send tracking details after dispatch. No payment has been collected online.',
  },
  ewallet: {
    label: 'GCash',
    headline: () => 'Send your payment, then upload the screenshot below.',
    note: 'We’ll confirm your payment and send delivery updates by email.',
  },
  bank: {
    label: 'Bank transfer',
    headline: () => 'Send your payment, then upload the screenshot below.',
    note: 'We’ll confirm your payment and send delivery updates by email.',
  },
}

function OrderConfirmation() {
  const { state } = useLocation()

  // Someone opened this page directly, without placing an order
  if (!state) return <Navigate to='/' replace />

  const { orderNumber, placedAt, items, total, payment, customer } = state
  const info = paymentInfo[payment] || paymentInfo.cod

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = total - subtotal

  const date = new Date(placedAt || Date.now()).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  })

  const addressLine = [customer.apartment, customer.address].filter(Boolean).join(', ')
  const cityLine = `${customer.city}, ${customer.region} ${customer.postal}`

  return (
    <>
      <header className='confirm-header'>
        <Link to='/' className='logo'>Mobosen</Link>
        <p className='small muted'>ORDER CONFIRMED</p>
      </header>

      <div className='confirm-content'>
        <div className='confirm-mark'>
          <Check size={24} strokeWidth={1.5} />
        </div>

        <div className='confirm-intro'>
          <p className='label'>Order {orderNumber} · {date}</p>
          <h2>A good choice, {customer.firstName}.</h2>
          <p className='muted'>
            Your order is in. We’ll send the details and delivery updates to {customer.email}.
          </p>
        </div>

        <div className='order-card'>
          {items.map((item) => (
            <div key={item.key} className='order-line'>
              <div className='order-line__media'>
                   <img src={item.image} alt={item.name} />
              </div>
              <div className='order-line__details'>
                <p className='order-line__name'>{item.name}</p>
                <p className='small muted'>
                  {item.color}
                  {item.variantLabel ? ` · ${item.variantLabel}` : ''}
                  {item.romType ? ` · ${item.romType}` : ''}
                </p>
                <p className='small muted'>Quantity {item.quantity}</p>
              </div>
              <p>{formatPrice(item.price * item.quantity)}</p>
            </div>
          ))}

          <div className='divider' />
          <div className='sum-row'><span className='muted'>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className='sum-row'><span className='muted'>Standard shipping</span><span>{formatPrice(shipping)}</span></div>
          <div className='divider' />
          <div className='sum-row total'>
            <span>{payment === 'cod' ? 'Total due on delivery' : 'Total due'}</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>

        <div className='confirm-details'>
          <div className='confirm-details__col'>
            <p className='label'>Delivering to</p>
            <p className='address'>
              {customer.name}<br />
              {addressLine}<br />
              {cityLine}<br />
              {customer.country}
            </p>
          </div>

          <div className='confirm-details__col'>
            <p className='label'>{info.label}</p>
            <p className='address'>{info.headline(total)}</p>
            <p className='small muted'>{info.note}</p>

             {payment !== 'cod' && (
              <div style={{ marginTop: '24px' }}>
              <ProofUpload orderNumber={orderNumber} />
              </div>
               )}
          </div>
        </div>

        <div className='divider' />

        <div className='confirm-actions'>
          <Link to='/shop' className='btn btn-primary'>
            Continue shopping <ArrowRight size={20} strokeWidth={1.5} />
          </Link>
          <p className='small muted'>Questions? hello@mobosen.example</p>
        </div>
      </div>
    </>
  )
}

export default OrderConfirmation