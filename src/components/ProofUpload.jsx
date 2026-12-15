// import { useState } from 'react'
// import { Upload, Clock } from 'lucide-react'
// import { getOrder, attachProof } from '../utils/orderStore'
// import { formatPrice } from '../utils/formatPrice'

// // Change these to your real account details
// const PAY_DETAILS = {
//   ewallet: { title: 'GCash', lines: ['Account name: Mobosen', 'Number: 0917 000 0000'] },
//   bank: { title: 'Bank transfer', lines: ['Bank: BDO', 'Account name: Mobosen', 'Account number: 0000 0000 0000'] },
// }

// // Makes the screenshot small so it fits in localStorage while testing
// function toDataUrl(file, max = 900) {
//   return new Promise((resolve, reject) => {
//     const img = new Image()
//     const url = URL.createObjectURL(file)
//     img.onload = () => {
//       const scale = Math.min(1, max / Math.max(img.width, img.height))
//       const canvas = document.createElement('canvas')
//       canvas.width = Math.round(img.width * scale)
//       canvas.height = Math.round(img.height * scale)
//       canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
//       URL.revokeObjectURL(url)
//       resolve(canvas.toDataURL('image/jpeg', 0.8))
//     }
//     img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bad image')) }
//     img.src = url
//   })
// }

// // Shows payment instructions and an upload button for GCash / bank transfer orders.
// // Use it on the order confirmation page and on My Orders:
// //   <ProofUpload orderNumber={order.orderNumber} />
// function ProofUpload({ orderNumber, onUploaded }) {
//   const [order, setOrder] = useState(getOrder(orderNumber))
//   const [error, setError] = useState('')
//   const [busy, setBusy] = useState(false)

//   // Nothing to show for cash on delivery, paid orders, or unknown orders
//   if (!order || order.payment === 'cod' || order.paymentStatus === 'Paid') return null

//   const method = order.payment === 'gcash' ? 'ewallet' : order.payment
//   const details = PAY_DETAILS[method]

//   const handleFile = async (e) => {
//     const file = e.target.files[0]
//     e.target.value = ''
//     if (!file) return
//     setError('')
//     if (!file.type.startsWith('image/')) return setError('Please choose an image (JPG or PNG).')
//     if (file.size > 5 * 1024 * 1024) return setError('The image must be 5 MB or smaller.')

//     setBusy(true)
//     try {
//       const dataUrl = await toDataUrl(file)
//       attachProof(orderNumber, dataUrl, file.name)
//       const next = getOrder(orderNumber)
//       setOrder(next)
//       if (onUploaded) onUploaded(next)
//     } catch {
//       setError('Could not read that image. Please try another one.')
//     }
//     setBusy(false)
//   }

//   // Already uploaded, waiting for the admin
//   if (order.paymentStatus === 'For Verification') {
//     return (
//       <div className='proof'>
//         <div className='proof__status'>
//           <Clock size={18} strokeWidth={1.5} />
//           <div>
//             <p className='proof__title'>Payment screenshot received</p>
//             <p className='small muted'>We are checking it. This order will show Paid once it is confirmed.</p>
//           </div>
//         </div>
//         {order.proofFilePath && <img className='proof__thumb' src={order.proofFilePath} alt='Your payment screenshot' />}
//         <label className='proof__replace small accent-link'>
//           Upload a different screenshot
//           <input type='file' accept='image/*' onChange={handleFile} hidden />
//         </label>
//         {error && <p className='form-error' role='alert'>{error}</p>}
//       </div>
//     )
//   }

//   // Unpaid, or the last screenshot was rejected
//   return (
//     <div className='proof'>
//       <p className='proof__title'>
//         {order.paymentStatus === 'Rejected' ? 'Your last screenshot was not accepted' : `Pay with ${details ? details.title : 'your selected method'}`}
//       </p>
//       {order.paymentStatus === 'Rejected' && (
//         <p className='small muted'>Please upload a clearer screenshot of your payment.</p>
//       )}
//       {details && (
//         <div className='proof__box'>
//           <p className='small'>Send <strong>{formatPrice(order.total)}</strong> to:</p>
//           {details.lines.map((line) => <p key={line} className='small muted'>{line}</p>)}
//           <p className='small muted'>Use {order.orderNumber} as the reference.</p>
//         </div>
//       )}
//       <label className='btn btn-primary proof__btn'>
//         <Upload size={16} strokeWidth={1.5} /> {busy ? 'Uploading…' : 'Upload payment screenshot'}
//         <input type='file' accept='image/*' onChange={handleFile} hidden disabled={busy} />
//       </label>
//       {error && <p className='form-error' role='alert'>{error}</p>}
//     </div>
//   )
// }

// export default ProofUpload


import { useState, useEffect } from 'react'
import { Upload, Clock } from 'lucide-react'
import { getOrder, uploadProof } from '../utils/orderStore'
import { fileUrl } from '../utils/api'
import { formatPrice } from '../utils/formatPrice'

// Change these to your real account details
const PAY_DETAILS = {
  ewallet: { title: 'GCash', lines: ['Account name: Mobosen', 'Number: 0917 000 0000'] },
  bank: { title: 'Bank transfer', lines: ['Bank: BDO', 'Account name: Mobosen', 'Account number: 0000 0000 0000'] },
}

// Shrinks big phone screenshots or photos to a JPEG (max 1600px) so the upload is small and fast
function shrink(file, max = 1600) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('bad image'))), 'image/jpeg', 0.85)
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bad image')) }
    img.src = url
  })
}

// Shows payment instructions and an upload button for GCash / bank transfer orders.
//   <ProofUpload order={order} onUploaded={reload} />   when you already have the order
//   <ProofUpload orderNumber={orderNumber} />            it loads the order itself
function ProofUpload({ order: initial, orderNumber, onUploaded }) {
  const [order, setOrder] = useState(initial ?? null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (initial) setOrder(initial)
  }, [initial])

  useEffect(() => {
    if (initial || !orderNumber) return
    let alive = true
    getOrder(orderNumber).then((o) => alive && setOrder(o)).catch(() => {})
    return () => { alive = false }
  }, [initial, orderNumber])

  // Nothing to show for cash on delivery, paid or cancelled orders, or unknown orders
  if (!order || order.payment === 'cod' || order.paymentStatus === 'Paid' || order.status === 'Cancelled') return null

  const method = order.payment === 'gcash' ? 'ewallet' : order.payment
  const details = PAY_DETAILS[method]

  const handleFile = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    setError('')
    if (!file.type.startsWith('image/')) return setError('Please choose an image (JPG or PNG).')
    if (file.size > 15 * 1024 * 1024) return setError('The image must be 15 MB or smaller.')

    setBusy(true)
    try {
      const small = await shrink(file)
      const next = await uploadProof(order.orderNumber, small)
      setOrder(next)
      if (onUploaded) onUploaded(next)
    } catch (err) {
      setError(err.message === 'bad image' ? 'Could not read that image. Please try another one.' : err.message)
    }
    setBusy(false)
  }

  // Already uploaded, waiting for the admin
  if (order.paymentStatus === 'For Verification') {
    return (
      <div className='proof'>
        <div className='proof__status'>
          <Clock size={18} strokeWidth={1.5} />
          <div>
            <p className='proof__title'>Payment screenshot received</p>
            <p className='small muted'>We are checking it. This order will show Paid once it is confirmed.</p>
          </div>
        </div>
        {order.proofFilePath && <img className='proof__thumb' src={fileUrl(order.proofFilePath)} alt='Your payment screenshot' />}
      </div>
    )
  }

  // Unpaid, or the last screenshot was rejected
  return (
    <div className='proof'>
      <p className='proof__title'>
        {order.paymentStatus === 'Rejected' ? 'Your last screenshot was not accepted' : `Pay with ${details ? details.title : 'your selected method'}`}
      </p>
      {order.paymentStatus === 'Rejected' && (
        <p className='small muted'>Please upload a clearer screenshot of your payment.</p>
      )}
      {details && (
        <div className='proof__box'>
          <p className='small'>Send <strong>{formatPrice(order.total)}</strong> to:</p>
          {details.lines.map((line) => <p key={line} className='small muted'>{line}</p>)}
          <p className='small muted'>Use {order.orderNumber} as the reference.</p>
        </div>
      )}
      <label className='btn btn-primary proof__btn'>
        <Upload size={16} strokeWidth={1.5} /> {busy ? 'Uploading…' : 'Upload payment screenshot'}
        <input type='file' accept='image/*' onChange={handleFile} hidden disabled={busy} />
      </label>
      {error && <p className='form-error' role='alert'>{error}</p>}
    </div>
  )
}

export default ProofUpload