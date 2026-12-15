// import { Link } from 'react-router-dom'
// import { products } from '../data/products'
// import PhoneCard from '../components/product/PhoneCard'

// function Home() {
//   const featured = products.slice(0, 4)
//   const brands = ['Xiaomi', 'Redmi', 'Poco', 'Realme']

//   return (
//     <>
//       <section className='hero'>
//         <h2>Thoughtfully chosen smartphones.</h2>
//         <p>A little less noise. A lot more possibility.</p>
//         <Link to='/shop' className='btn'>Shop phones</Link>
//       </section>

//       <section>
//         <h2>Featured</h2>
//         <div className='grid'>
//           {featured.map((p) => (
//             <PhoneCard key={p.id} product={p} />
//           ))}
//         </div>
//       </section>

//       <section>
//         <h2>Shop by brand</h2>
//         <div className='brand-tiles'>
//           {brands.map((b) => (
//             <Link key={b} to={`/shop?brand=${b}`} className='brand-tile'>{b}</Link>
//           ))}
//         </div>
//       </section>

//       <section className='trust-strip'>
//         <p>Warranty</p>
//         <p>Tested before shipping</p>
//         <p>Cash on delivery</p>
//       </section>
//     </>
//   )
// }

// export default Home


import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ShieldCheck, ClipboardCheck, Banknote } from 'lucide-react'
import PhoneCard from '../components/product/PhoneCard'
import heroImg from '../assets/hero.jpg'
import { formatPrice } from '../utils/formatPrice'
import { brands } from '../data/brands'
import { useState, useEffect } from 'react'


const trust = [
  { icon: ShieldCheck, title: 'Warranty', text: 'Coverage varies by model. Review the terms before ordering.' },
  { icon: ClipboardCheck, title: 'Tested before shipping', text: 'Device checks are included in the dispatch process.' },
  { icon: Banknote, title: 'Cash on delivery', text: 'Available for eligible delivery areas at checkout.' },
]

function Home() {

  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then((res) => res.json())
      .then(setProducts)
      .catch(() => {})
  }, [])

  const featured = products.slice(0, 4)
  const lowest = products.length ? Math.min(...products.map((p) => p.base_price)) : null

  return (
    <>
      <section className='hero'>
        <div className='hero-intro'>
          <p className='label'>Considered tech. Everyday value.</p>
          <h2>More phone.<br />Less noise.</h2>
          <p className='muted'>
            Discover thoughtfully selected China ROM smartphones. Exceptional hardware, with the details made clear.
          </p>
          <Link to='/shop' className='btn btn-primary'>
            Explore the collection <ArrowRight size={20} strokeWidth={1.5} />
          </Link>
          <p className='small muted'>XIAOMI · REDMI · IQOO · REALME</p>
        </div>

        <div className='hero-media'>
          <img src={heroImg} alt='Iqoo z11-turbo' />
          <div className='hero-caption small'>
            <span>iQOO Z11 Turbo · White</span>
            {lowest !== null && <span className='muted'>From {formatPrice(lowest)}</span>}
            {/* <span className='muted'>From {formatPrice(Math.min(...products.map((p) => p.price)))}</span>   */}
          </div>
        </div>
      </section>

      <section className='section featured'>
        <div className='section-heading'>
          <div>
            <p className='label'>The everyday, upgraded</p>
            <h2>A few considered choices.</h2>
          </div>
          <Link to='/shop' className='btn btn-quiet'>
            Shop all phones <ArrowRight size={20} strokeWidth={1.5} />
          </Link>
        </div>
        <div className='grid-4'>
          {featured.map((p) => (
            <PhoneCard key={p.product_id} product={p} />
            // <PhoneCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className='section'>
        <p className='label'>Find your familiar</p>
        <div className='grid-4'>
          {brands.map((b) => (
            <Link key={b.name} to={`/shop?brand=${b.name}`} className='brand-tile'>
              <div className='brand-tile__top'>
                <span>{b.name}</span>
                <ArrowUpRight size={20} strokeWidth={1.5} />
              </div>
              <p className='small muted'>{b.line}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className='guide'>
        <div className='guide-heading'>
          <p className='label'>Know your phone</p>
          <h2>China ROM.<br />Clearly explained.</h2>
        </div>
        <div className='guide-copy'>
          <p className='muted'>
            China ROM is software made for the Chinese market. English is available on listed models, but Google
            services may need setup. Network bands, notifications, Android Auto and banking apps can differ from
            global versions. Check compatibility before you choose.
          </p>
          <Link to='/about#china-rom' className='btn btn-secondary'>
            Read the China ROM guide <ArrowRight size={20} strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      <section className='trust-strip'>
        {trust.map(({ icon: Icon, title, text }) => (
          <div key={title} className='trust-item'>
            <Icon size={24} strokeWidth={1.5} />
            <div>
              <p className='trust-title'>{title}</p>
              <p className='small muted'>{text}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  )
}

export default Home