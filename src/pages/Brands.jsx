// import { useState, useEffect } from 'react'
// import { Link } from 'react-router-dom'
// import { ArrowUpRight } from 'lucide-react'
// import { formatPrice } from '../utils/formatPrice'

// function Brands() {
//   const [brands, setBrands] = useState([])
//   const [products, setProducts] = useState([])
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     async function loadData() {
//       try {
//         const [bRes, pRes] = await Promise.all([
//           fetch('http://localhost:5000/api/brands'),
//           fetch('http://localhost:5000/api/products')
//         ])
//         const bData = await bRes.json()
//         const pData = await pRes.json()
//         setBrands(bData)
//         setProducts(pData)
//       } catch (err) {
//         console.error('Failed to load data', err)
//       } finally {
//         setLoading(false)
//       }
//     }
//     loadData()
//   }, [])

//   // Calculate counts and min prices using the API data
//   const cards = brands
//     .map((b) => {
//       const list = products.filter((p) => p.brand === b.name)
//       return { 
//         ...b, 
//         count: list.length, 
//         from: list.length ? Math.min(...list.map((p) => p.base_price)) : null 
//       }
//     })
//     .filter((b) => b.count > 0)

//   if (loading) return <div className='info-page'><p>Loading brands...</p></div>

//   return (
//     <div className='info-page'>
//       <div className='page-heading'>
//         <p className='label'>Our brands</p>
//         <h2>The brands we carry.</h2>
//         <p className='muted'>
//           A small, considered selection. Choose a brand to see every phone we offer from it.
//         </p>
//       </div>

//       <div className='brand-grid'>
//         {cards.map((b) => (
//           <Link key={b.name} to={`/shop?brand=${b.name}`} className='brand-card'>
//             <div className='brand-tile__top'>
//               <span>{b.name}</span>
//               <ArrowUpRight size={20} strokeWidth={1.5} />
//             </div>
//             <p className='muted'>{b.description}</p>
//             <div className='brand-card__meta small muted'>
//               <span>{b.count} phone{b.count > 1 ? 's' : ''}</span>
//               {b.from && <span>From {formatPrice(b.from)}</span>}
//             </div>
//           </Link>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default Brands


import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { formatPrice } from '../utils/formatPrice'

function Brands() {
  const [brands, setBrands] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true)
        const [bRes, pRes] = await Promise.all([
          fetch('http://localhost:5000/api/brands'),
          fetch('http://localhost:5000/api/products')
        ])
        
        if (!bRes.ok || !pRes.ok) throw new Error('Server error')
        
        const bData = await bRes.json()
        const pData = await pRes.json()
        setBrands(bData)
        setProducts(pData)
      } catch (err) {
        setError('Could not connect to server.')
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  if (loading) return <div className='info-page' style={{textAlign:'center', padding:'4rem'}}><p>Loading brands...</p></div>
  if (error) return <div className='info-page' style={{textAlign:'center', padding:'4rem'}}><p style={{color:'red'}}>{error}</p></div>

  // Calculate counts and min prices using the API data
  const cards = brands
    .map((b) => {
      const list = products.filter((p) => p.brand === b.name)
      return { 
        ...b, 
        count: list.length, 
        from: list.length ? Math.min(...list.map((p) => p.base_price)) : null 
      }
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
        {cards.length === 0 ? (
           <p className='muted'>No brands found.</p>
        ) : (
          cards.map((b) => (
            <Link key={b.name} to={`/shop?brand=${b.name}`} className='brand-card'>
              <div className='brand-tile__top'>
                <span>{b.name}</span>
                <ArrowUpRight size={20} strokeWidth={1.5} />
              </div>
              <p className='muted'>{b.description}</p>
              <div className='brand-card__meta small muted'>
                <span>{b.count} phone{b.count > 1 ? 's' : ''}</span>
                {b.from && <span>From {formatPrice(b.from)}</span>}
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  )
}

export default Brands