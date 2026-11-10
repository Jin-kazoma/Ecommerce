import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronDown, Minus, Plus, Info, ArrowUpRight } from 'lucide-react'
import { products } from '../data/products'
import PhoneCard from '../components/product/PhoneCard'
import { formatPrice } from '../utils/formatPrice'

const priceOrder = ['Under ₱10,000', '₱10,000 – ₱24,999', '₱25,000 and up']
const priceRange = (price) => {
  if (price < 10000) return priceOrder[0]
  if (price < 25000) return priceOrder[1]
  return priceOrder[2]
}

const variantsOf = (p) => p.variants || [{ ram: p.ram, storage: p.storage }]

// Each group returns a LIST of values per phone (getValues)
const groups = [
  { key: 'brand', title: 'Brand', getValues: (p) => [p.brand] },
  { key: 'price', title: 'Price', getValues: (p) => [priceRange(p.price)] },
  { key: 'ram', title: 'RAM', getValues: (p) => variantsOf(p).map((v) => `${v.ram}GB`) },
  { key: 'storage', title: 'Storage', getValues: (p) => variantsOf(p).map((v) => `${v.storage}GB`) },
  {
    key: 'availability',
    title: 'Availability',
    getValues: (p) => [p.soldOut ? 'Sold out' : 'In stock', ...(p.oldPrice ? ['On sale'] : [])],
  },
]

// Build each group's options (with counts) from the product data
function getOptions(group) {
  const counts = {}
  products.forEach((p) => {
    new Set(group.getValues(p)).forEach((v) => {
      counts[v] = (counts[v] || 0) + 1
    })
  })
  const values = Object.keys(counts)
  if (group.key === 'price') values.sort((a, b) => priceOrder.indexOf(a) - priceOrder.indexOf(b))
  if (group.key === 'ram' || group.key === 'storage') values.sort((a, b) => parseInt(a) - parseInt(b))
  return values.map((value) => ({ value, count: counts[value] }))
}

const groupData = groups.map((g) => ({ ...g, options: getOptions(g) }))
const prices = products.map((p) => p.price)
const priceSummary = `${formatPrice(Math.min(...prices))} – ${formatPrice(Math.max(...prices))}`
const emptySelection = Object.fromEntries(groups.map((g) => [g.key, []]))

function Shop() {
  const [searchParams] = useSearchParams()
  const [selected, setSelected] = useState(emptySelection)
  const [open, setOpen] = useState({ brand: true })
  const [sort, setSort] = useState('featured')

  const rawQuery = searchParams.get('q') || ''
  const q = rawQuery.trim().toLowerCase()

  // Pre-select a brand when arriving from /shop?brand=Xiaomi
  useEffect(() => {
    const brand = searchParams.get('brand')
    setSelected((prev) => ({ ...prev, brand: brand ? [brand] : [] }))
  }, [searchParams])

  const toggleOption = (key, value) =>
    setSelected((prev) => ({
      ...prev,
      [key]: prev[key].includes(value) ? prev[key].filter((v) => v !== value) : [...prev[key], value],
    }))

  const toggleGroup = (key) => setOpen((prev) => ({ ...prev, [key]: !prev[key] }))
  const reset = () => setSelected(emptySelection)

  let results = products.filter((p) => {
    const searchText = [p.name, p.brand].join(' ').toLowerCase()
    const matchesSearch = !q || searchText.includes(q)
    const matchesFilters = groups.every(
      (g) => selected[g.key].length === 0 || g.getValues(p).some((v) => selected[g.key].includes(v))
    )
    return matchesSearch && matchesFilters
  })

  if (sort === 'low') results = [...results].sort((a, b) => a.price - b.price)
  if (sort === 'high') results = [...results].sort((a, b) => b.price - a.price)

  return (
    <div className='catalog'>
      {/* <p className='breadcrumb'>
        <Link to='/'>Home</Link> &nbsp;/&nbsp; Shop
      </p> */}

      <div className='catalog-heading'>
        <div className='catalog-heading__text'>
          <p className='label'>The collection</p>
          <h2>Find your everyday upgrade.</h2>
          <p className='muted'>Considered phones. All the details, without the noise.</p>
          {q && (
            <p className='small muted'>
              Results for “{rawQuery}” · <Link to='/shop'>Clear search</Link>
            </p>
          )}
        </div>

        <div className='sort'>
          <p className='muted'>{results.length} phones</p>
          <div className='select-wrap'>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value='featured'>Sort: Featured</option>
              <option value='low'>Sort: Price, low to high</option>
              <option value='high'>Sort: Price, high to low</option>
            </select>
            <ChevronDown size={16} strokeWidth={1.5} />
          </div>
        </div>
      </div>

      <div className='divider' />

      <div className='catalog-layout'>
        <aside className='filters'>
          <div className='filters-title'>
            <span className='label'>Filters</span>
            <button className='link-btn small muted' onClick={reset}>Reset</button>
          </div>

          {groupData.map((g) => (
            <div key={g.key} className='filter-group'>
              <button className='filter-heading' onClick={() => toggleGroup(g.key)}>
                <span>{g.title}</span>
                {open[g.key] ? <Minus size={16} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}
              </button>

              {open[g.key] ? (
                <div className='filter-options'>
                  {g.options.map((o) => (
                    <label key={o.value} className='filter-option'>
                      <input
                        type='checkbox'
                        checked={selected[g.key].includes(o.value)}
                        onChange={() => toggleOption(g.key, o.value)}
                      />
                      <span>{o.value}</span>
                      <span className='small muted'>{o.count}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <p className='small muted'>
                  {g.key === 'price' ? priceSummary : g.options.map((o) => o.value).join(' · ')}
                </p>
              )}
            </div>
          ))}

          <div className='guidance'>
            <Info size={20} strokeWidth={1.5} />
            <p>A note on China ROM</p>
            <p className='small muted'>
              Designed for the Chinese market. Check local network bands and app support before ordering.
            </p>
            <Link to='/about#china-rom' className='small accent-link'>
              Read the guide <ArrowUpRight size={12} strokeWidth={1.5} />
            </Link>
          </div>
        </aside>

        <div className='results'>
          {results.length === 0 ? (
            <div className='empty'>
              <p>No phones match{q ? ` “${rawQuery}”` : ' your filters'}.</p>
              <button className='btn btn-secondary' onClick={reset}>Reset filters</button>
            </div>
          ) : (
            <div className='grid-3'>
              {results.map((p) => (
                <PhoneCard key={p.id} product={p} />
              ))}
            </div>
          )}

          <div className='results-end small muted'>
            <p>
              {results.length === 0
                ? 'Showing 0 phones'
                : `Showing 1–${results.length} of ${results.length} phones`}
            </p>
            <p>All prices in PHP</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Shop