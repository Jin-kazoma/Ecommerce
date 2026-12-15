// import { Link } from 'react-router-dom'
// import { Plus, Pencil } from 'lucide-react'
// import { products } from '../../data/products'
// import { formatPrice } from '../../utils/formatPrice'

// function AdminProducts() {
//   // TODO: later load from Supabase instead of products.js
//   return (
//     <div className='admin-page'>
//       <div className='admin-top'>
//         <div>
//           <p className='label'>Admin</p>
//           <h2>Products</h2>
//         </div>
//         <Link to='/admin/products/new' className='btn btn-primary'>
//           <Plus size={20} strokeWidth={1.5} /> Add phone
//         </Link>
//       </div>

//       <div className='admin-table'>
//         <div className='admin-row admin-row--head small muted'>
//           <span>Phone</span>
//           <span>Brand</span>
//           <span>Price</span>
//           <span>Status</span>
//           <span />
//         </div>

//         {products.map((p) => (
//           <div key={p.id} className='admin-row'>
//             <span className='admin-product'>
//               <img src={p.image} alt='' />
//               {p.name}
//             </span>
//             <span>{p.brand}</span>
//             <span>{formatPrice(p.price)}</span>
//             <span className={p.soldOut ? 'status status--out' : 'status'}>
//               {p.soldOut ? 'Sold out' : 'In stock'}
//             </span>
//             <Link to={`/admin/products/${p.id}/edit`} className='small accent-link'>
//               <Pencil size={16} strokeWidth={1.5} /> Edit
//             </Link>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default AdminProducts


// import { useEffect, useState } from 'react'
// import { Link } from 'react-router-dom'
// import { Plus, Pencil } from 'lucide-react'
// import { formatPrice } from '../../utils/formatPrice'

// function AdminProducts() {
//   const [products, setProducts] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')

//   useEffect(() => {
//     fetch('http://localhost:5000/api/products')
//       .then((res) => {
//         if (!res.ok) throw new Error('Could not load products')
//         return res.json()
//       })
//       .then(setProducts)
//       .catch((err) => setError(err.message))
//       .finally(() => setLoading(false))
//   }, [])

//   return (
//     <div className='admin-page'>
//       <div className='admin-top'>
//         <div>
//           <p className='label'>Admin</p>
//           <h2>Products</h2>
//         </div>
//         <Link to='/admin/products/new' className='btn btn-primary'>
//           <Plus size={20} strokeWidth={1.5} /> Add phone
//         </Link>
//       </div>

//       {loading && <p className='muted'>Loading phones…</p>}
//       {error && <p className='form-error'>{error}</p>}

//       {!loading && !error && (
//         <div className='admin-table'>
//           <div className='admin-row admin-row--head small muted'>
//             <span>Phone</span>
//             <span>Brand</span>
//             <span>Price</span>
//             <span>Status</span>
//             <span />
//           </div>

//           {products.length === 0 && (
//             <div className='admin-row'><span className='muted'>No phones yet.</span></div>
//           )}

//           {products.map((p) => (
//             <div key={p.product_id} className='admin-row'>
//               <span className='admin-product'>
//                 {p.image_path ? (
//                   <img src={p.image_path} alt='' referrerPolicy='no-referrer' />
//                 ) : (
//                   <img alt='' style={{ visibility: 'hidden' }} />
//                 )}
//                 {p.name}
//               </span>
//               <span>{p.brand}</span>
//               <span>{formatPrice(p.base_price)}</span>
//               <span className='status'>Active</span>
//               <Link to={`/admin/products/${p.product_id}/edit`} className='small accent-link'>
//                 <Pencil size={16} strokeWidth={1.5} /> Edit
//               </Link>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   )
// }

// export default AdminProducts

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { formatPrice } from '../../utils/formatPrice'

function AdminProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then((res) => {
        if (!res.ok) throw new Error('Could not load products')
        return res.json()
      })
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const handleDelete = async (p) => {
    if (!window.confirm(`Delete "${p.name}"? This cannot be undone.`)) return
    try {
      const res = await fetch(`http://localhost:5000/api/products/${p.product_id}`, {
        method: 'DELETE',
      })
      if (!res.ok) throw new Error()
      setProducts((list) => list.filter((x) => x.product_id !== p.product_id))
    } catch {
      alert('Could not delete this phone. Please try again.')
    }
  }

  return (
    <div className='admin-page'>
      <div className='admin-top'>
        <div>
          <p className='label'>Admin</p>
          <h2>Products</h2>
        </div>
        <Link to='/admin/products/new' className='btn btn-primary'>
          <Plus size={20} strokeWidth={1.5} /> Add phone
        </Link>
      </div>

      {loading && <p className='muted'>Loading phones…</p>}
      {error && <p className='form-error'>{error}</p>}

      {!loading && !error && (
        <div className='admin-table'>
          <div className='admin-row admin-row--head small muted'>
            <span>Phone</span>
            <span>Brand</span>
            <span>Price</span>
            <span>Status</span>
            <span />
          </div>

          {products.length === 0 && (
            <div className='admin-row'><span className='muted'>No phones yet.</span></div>
          )}

          {products.map((p) => (
            <div key={p.product_id} className='admin-row'>
              <span className='admin-product'>
                {p.image_path ? (
                  <img src={p.image_path} alt='' referrerPolicy='no-referrer' />
                ) : (
                  <img alt='' style={{ visibility: 'hidden' }} />
                )}
                {p.name}
              </span>
              <span>{p.brand}</span>
              <span>{formatPrice(p.base_price)}</span>
              <span className='status'>Active</span>
              <span style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <Link to={`/admin/products/${p.product_id}/edit`} className='small accent-link'>
                  <Pencil size={16} strokeWidth={1.5} /> Edit
                </Link>
                <button
                  type='button'
                  className='link-btn small'
                  style={{ color: '#A94438', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  onClick={() => handleDelete(p)}
                >
                  <Trash2 size={16} strokeWidth={1.5} /> Delete
                </button>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminProducts