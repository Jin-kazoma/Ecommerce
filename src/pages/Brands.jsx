import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { brands } from '../data/brands'
import { products } from '../data/products'
import { formatPrice } from '../utils/formatPrice'

function Brands() {
  // Only show brands that have phones in the catalog
  const cards = brands
    .map((b) => {
      const list = products.filter((p) => p.brand === b.name)
      return { ...b, count: list.length, from: list.length ? Math.min(...list.map((p) => p.price)) : null }
    })
    .filter((b) => b.count > 0)

  return (
    <div className='info-page'>
      <div className='page-heading'>
        <p className='label'>Our brands</p>
        <h2>The brands we carry.</h2>
        <p className='muted'>
          A small, considered selection. Choose a brand to see every phone we offer from it.
        </p>
      </div>

      <div className='brand-grid'>
        {cards.map((b) => (
          <Link key={b.name} to={`/shop?brand=${b.name}`} className='brand-card'>
            <div className='brand-tile__top'>
              <span>{b.name}</span>
              <ArrowUpRight size={20} strokeWidth={1.5} />
            </div>
            <p className='muted'>{b.description}</p>
            <div className='brand-card__meta small muted'>
              <span>{b.count} phone{b.count > 1 ? 's' : ''}</span>
              <span>From {formatPrice(b.from)}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Brands