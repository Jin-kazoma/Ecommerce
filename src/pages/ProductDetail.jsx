// import { useState } from 'react'
// import { useParams, Link } from 'react-router-dom'
// import { products } from '../data/products'
// import { useCart } from '../context/CartContext'
// import PhoneCard from '../components/product/PhoneCard'

// function ProductDetail() {
//   const { id } = useParams()
//   const { addToCart } = useCart()
//   const product = products.find((p) => p.id === Number(id))

//   const [color, setColor] = useState(product ? product.colors[0] : '')
//   const [quantity, setQuantity] = useState(1)

//   if (!product) {
//     return (
//       <>
//         <h2>Phone not found</h2>
//         <Link to='/shop'>Back to shop</Link>
//       </>
//     )
//   }

//   const related = products.filter((p) => p.id !== product.id).slice(0, 4)

//   return (
//     <>
//       <div className='detail'>
//         <img src={product.image} alt={product.name} />

//         <div>
//           <span className='badge'>{product.romType}</span>
//           <h2>{product.name}</h2>
//           <p className='price'>₱{product.price}</p>
//           <p>{product.description}</p>
//           <p>{product.ram}GB RAM / {product.storage}GB storage</p>

//           <h4>Color</h4>
//           <div className='options'>
//             {product.colors.map((c) => (
//               <button
//                 key={c}
//                 className={c === color ? 'option active' : 'option'}
//                 onClick={() => setColor(c)}
//               >
//                 {c}
//               </button>
//             ))}
//           </div>

//           <h4>Quantity</h4>
//           <div className='qty'>
//             <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
//             <span>{quantity}</span>
//             <button onClick={() => setQuantity(quantity + 1)}>+</button>
//           </div>

//           <button className='btn full' onClick={() => addToCart(product, color, quantity)}>
//             Add to cart
//           </button>

//           <h4>Specifications</h4>
//           <table className='spec-table'>
//             <tbody>
//               {Object.entries(product.specs).map(([key, value]) => (
//                 <tr key={key}>
//                   <td>{key}</td>
//                   <td>{value}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       <section>
//         <h3>You may also like</h3>
//         <div className='grid'>
//           {related.map((p) => (
//             <PhoneCard key={p.id} product={p} />
//           ))}
//         </div>
//       </section>
//     </>
//   )
// }

// export default ProductDetail


import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Minus, Plus, Info, ArrowRight } from 'lucide-react'
import { products, colorHex } from '../data/products'
import { useCart } from '../context/CartContext'
import PhoneCard from '../components/product/PhoneCard'
import { formatPrice } from '../utils/formatPrice'

const panels = [
  {
    key: 'warranty',
    title: 'Warranty',
    text: 'Warranty coverage depends on the model and seller terms. Review the applicable coverage, exclusions and return process before placing your order.',
  },
  {
    key: 'shipping',
    title: 'Shipping',
    text: 'Enter your address at checkout to see delivery charges and available payment methods. Dispatch and delivery estimates are confirmed with your order.',
  },
]

function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!product) {
    return (
      <div className='page'>
        <h2>Phone not found</h2>
        <Link to='/shop'>Back to shop</Link>
      </div>
    )
  }

  // key resets the selections when you open a different phone
  return <ProductView key={product.id} product={product} />
}

function ProductView({ product }) {
  const { addToCart } = useCart()

  const variants = product.variants || [
    { ram: product.ram, storage: product.storage, price: product.price },
  ]
  const gallery = product.gallery || [product.image]

  const [color, setColor] = useState(product.colors[0])
  const [variantIndex, setVariantIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [openPanels, setOpenPanels] = useState({ warranty: true, shipping: true })

  const variant = variants[variantIndex]
  const related = products.filter((p) => p.id !== product.id).slice(0, 4)

  const togglePanel = (key) => setOpenPanels((prev) => ({ ...prev, [key]: !prev[key] }))

  return (
    <div className='detail-main'>
      <p className='breadcrumb'>
        <Link to='/'>Home</Link> &nbsp;/&nbsp; <Link to='/shop'>Shop</Link> &nbsp;/&nbsp; {product.name}
      </p>

      <div className='detail-overview'>
        {/* Left: gallery and specifications */}
        <div className='detail-left'>
          <div className='gallery-main'>
            <img src={gallery[activeImage]} alt={product.name} />
          </div>

          {gallery.length > 1 && (
            <div className='thumbs'>
              {gallery.map((src, i) => (
                <button
                  key={i}
                  className={i === activeImage ? 'thumb active' : 'thumb'}
                  onClick={() => setActiveImage(i)}
                  aria-label={`Show image ${i + 1}`}
                >
                  <img src={src} alt='' />
                </button>
              ))}
            </div>
          )}

          <div className='specs'>
            <h3>The essentials.</h3>
            <div>
              {Object.entries(product.specs).map(([name, value]) => (
                <div key={name} className='spec-row'>
                  <span>{name}</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
            <p className='small muted'>
              Specifications shown for the selected {variant.ram}GB / {variant.storage}GB configuration.
            </p>
          </div>
        </div>

        {/* Right: purchase panel */}
        <div className='purchase'>
          <div className='intro'>
            <p className='label'>
              {product.brand}{product.tagline ? ` · ${product.tagline}` : ''}
            </p>
            <h2>{product.name}</h2>
            <div className='price-row'>
              <span className='big-price'>{formatPrice(variant.price)}</span>
              <span className='rom-badge'>{product.romType}</span>
            </div>
            <p className='muted lead'>{product.description}</p>
          </div>

          {product.romType === 'China ROM' && (
            <div className='rom-note'>
              <div className='rom-note__title'>
                <Info size={16} strokeWidth={1.5} />
                <span>Please read · Original China ROM</span>
              </div>
              <p className='small muted'>
                English and Chinese supported. Google Play may need manual setup. Some Google features,
                Android Auto, banking apps and notifications may not work as on a global ROM. Check carrier
                bands locally; no global ROM conversion is included.
              </p>
            </div>
          )}

          <div className='choice'>
            <p>Color — {color}</p>
            <div className='swatches'>
              {product.colors.map((c) => (
                <button
                  key={c}
                  className={c === color ? 'swatch active' : 'swatch'}
                  onClick={() => setColor(c)}
                  aria-label={c}
                >
                  <span style={{ background: colorHex[c] || '#CCCCCC' }} />
                </button>
              ))}
            </div>
          </div>

          <div className='choice'>
            <p>Memory &amp; storage</p>
            <div className='variant-options'>
              {variants.map((v, i) => (
                <button
                  key={`${v.ram}-${v.storage}`}
                  className={i === variantIndex ? 'variant active' : 'variant'}
                  onClick={() => setVariantIndex(i)}
                >
                  {v.ram}GB / {v.storage}GB
                </button>
              ))}
            </div>
          </div>

          <div className='buy-row'>
            <div className='stepper'>
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label='Decrease quantity'>
                <Minus size={16} strokeWidth={1.5} />
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} aria-label='Increase quantity'>
                <Plus size={16} strokeWidth={1.5} />
              </button>
            </div>
            <p className='small muted'>
              {product.soldOut ? 'Sold out' : 'In stock · Ready for dispatch'}
            </p>
          </div>

          <button
            className='btn btn-primary btn-block'
            disabled={product.soldOut}
            onClick={() => addToCart(product, color, quantity, variant)}
          >
            {product.soldOut ? 'Sold out' : `Add to cart — ${formatPrice(variant.price * quantity)}`}
            {!product.soldOut && <Plus size={20} strokeWidth={1.5} />}
          </button>

          <p className='small muted center'>Shipping calculated at checkout · Prices in PHP</p>

          <div>
            {panels.map((panel) => (
              <div key={panel.key} className='accordion'>
                <button className='accordion-heading' onClick={() => togglePanel(panel.key)}>
                  <span>{panel.title}</span>
                  {openPanels[panel.key] ? <Minus size={16} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}
                </button>
                {openPanels[panel.key] && <p>{panel.text}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related phones */}
      <section className='related'>
        <div className='related-heading'>
          <h2>You may also like.</h2>
          <Link to='/shop' className='btn btn-quiet'>
            Explore all phones <ArrowRight size={20} strokeWidth={1.5} />
          </Link>
        </div>
        <div className='grid-4'>
          {related.map((p) => (
            <PhoneCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  )
}

export default ProductDetail