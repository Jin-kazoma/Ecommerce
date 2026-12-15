import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { getUser, logout } from '../../utils/auth'

function Navbar() {
  const { itemCount, openCart } = useCart()
  const navigate = useNavigate()
  const user = getUser()
  const isAdmin = user?.role === 'ADMIN'
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
    setSearchOpen(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className='navbar'>
      <Link to='/' className='logo'>Mobosen</Link>

      <nav className='nav-links'>
        <NavLink to='/shop'>Shop</NavLink>
        <Link to='/brands'>Brands</Link>
        <Link to='/about'>About</Link>

        {/* Admin sees only Dashboard here. Orders and Products are inside the dashboard sidebar. */}
        {isAdmin && <Link to='/admin'>Dashboard</Link>}

        {/* Customers */}
        {user && !isAdmin && <Link to='/my-orders'>My orders</Link>}
      </nav>

      <div className='nav-actions'>
        {searchOpen ? (
          <form className='nav-search' onSubmit={handleSearch}>
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search phones'
              aria-label='Search phones'
            />
            <button type='button' className='icon-btn' onClick={() => setSearchOpen(false)} aria-label='Close search'>
              <X size={20} strokeWidth={1.5} />
            </button>
          </form>
        ) : (
          <button className='icon-btn' onClick={() => setSearchOpen(true)} aria-label='Search'>
            <Search size={20} strokeWidth={1.5} />
          </button>
        )}

        {user ? (
          <button type='button' className='nav-text-btn' onClick={handleLogout}>Sign out</button>
        ) : (
          <Link to='/login' className='nav-text-btn'>Sign in</Link>
        )}

        <button className='cart-btn' onClick={openCart}>
          <ShoppingBag size={20} strokeWidth={1.5} />
          <span>({itemCount})</span>
        </button>
      </div>
    </header>
  )
}

export default Navbar