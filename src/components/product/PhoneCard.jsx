// import { Link } from 'react-router-dom'

// {/* featured cards - highlight card*/}

// function PhoneCard({ product }) {
//   return (
//     <Link to={`/product/${product.id}`} className='phone-card'>
//       <img src={product.image} alt={product.name} />
//       <span className='badge'>{product.romType}</span>
//       <h3>{product.name}</h3>
//       <p className='specs'>{product.ram}GB / {product.storage}GB</p>
//       <p className='price'>₱{product.price}</p>
//     </Link>
//   )
// }

// export default PhoneCard
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/formatPrice'

function PhoneCard({ product }) {
  const { addToCart } = useCart()
  const onSale = Boolean(product.oldPrice)

  const handleQuickAdd = (e) => {
    e.preventDefault() // stop the card link from opening the product page
    addToCart(product, product.colors[0])
  }

  return (
    <Link to={`/product/${product.id}`} className='phone-card'>
      <div className='phone-card__media'>
        <img src={product.image} alt={product.name} />

        {onSale && !product.soldOut && (
          <span className='tag tag--sale'>SAVE {formatPrice(product.oldPrice - product.price)}</span>
        )}
        {product.soldOut && <span className='tag tag--soldout'>SOLD OUT</span>}

        {!product.soldOut && (
          <button className='quick-add' onClick={handleQuickAdd}>
            Quick add &nbsp;+
          </button>
        )}
      </div>

      <div className='phone-card__details'>
        <h3>{product.name}</h3>
        <p className='phone-card__specs'>{product.ram}GB / {product.storage}GB</p>
        <div className='phone-card__row'>
          <div className='phone-card__prices'>
            <span className='phone-card__price'>{formatPrice(product.price)}</span>
            {onSale && <span className='price-old'>{formatPrice(product.oldPrice)}</span>}
          </div>
          <span className='rom-badge'>{product.romType}</span>
        </div>
      </div>
    </Link>
  )
}

export default PhoneCard