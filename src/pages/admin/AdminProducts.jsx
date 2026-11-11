import { Link } from 'react-router-dom'
import { Plus, Pencil } from 'lucide-react'
import { products } from '../../data/products'
import { formatPrice } from '../../utils/formatPrice'

function AdminProducts() {
  // TODO: later load from Supabase instead of products.js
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

      <div className='admin-table'>
        <div className='admin-row admin-row--head small muted'>
          <span>Phone</span>
          <span>Brand</span>
          <span>Price</span>
          <span>Status</span>
          <span />
        </div>

        {products.map((p) => (
          <div key={p.id} className='admin-row'>
            <span className='admin-product'>
              <img src={p.image} alt='' />
              {p.name}
            </span>
            <span>{p.brand}</span>
            <span>{formatPrice(p.price)}</span>
            <span className={p.soldOut ? 'status status--out' : 'status'}>
              {p.soldOut ? 'Sold out' : 'In stock'}
            </span>
            <Link to={`/admin/products/${p.id}/edit`} className='small accent-link'>
              <Pencil size={16} strokeWidth={1.5} /> Edit
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminProducts