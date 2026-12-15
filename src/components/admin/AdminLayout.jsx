import { useState,useEffect } from 'react'
import { NavLink, Link, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { LayoutDashboard, Smartphone, ClipboardList, Plus, LogOut, Store, Menu, X } from 'lucide-react'
import { getUser, logout } from '../../utils/auth'
import { getOrders } from '../../utils/orderStore'

// Wraps every admin page: sidebar on the left, the page on the right.
// Used as a layout route in App.jsx, so each admin page does not need its own header.
function AdminLayout() {
  const navigate = useNavigate()
  const user = getUser()
  const [open, setOpen] = useState(false)
  // const toVerify = getOrders().filter((o) => o.paymentStatus === 'For Verification').length
    const location = useLocation()
  const [toVerify, setToVerify] = useState(0)

  // Badge on "Orders": how many payment screenshots wait for you. Refreshes on every page change.
  useEffect(() => {
    getOrders()
      .then((orders) => setToVerify(orders.filter((o) => o.paymentStatus === 'For Verification').length))
      .catch(() => {})
  }, [location.pathname])

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  const linkClass = ({ isActive }) => (isActive ? 'adm-link active' : 'adm-link')
  const close = () => setOpen(false)

  return (
    <div className='adm-shell'>
      <header className='adm-topbar'>
        <button type='button' className='adm-menubtn' onClick={() => setOpen(true)} aria-label='Open menu'>
          <Menu size={22} strokeWidth={1.5} />
        </button>
        <span className='adm-brand'>Mobosen <span className='small muted'>Admin</span></span>
      </header>

      {open && <div className='adm-overlay' onClick={close} />}

      <aside className={open ? 'adm-sidebar open' : 'adm-sidebar'}>
        <div className='adm-sidebar__head'>
          <span className='adm-brand'>Mobosen <span className='small muted'>Admin</span></span>
          <button type='button' className='adm-closebtn' onClick={close} aria-label='Close menu'>
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <nav className='adm-nav'>
          <NavLink to='/admin' end className={linkClass} onClick={close}>
            <LayoutDashboard size={18} strokeWidth={1.5} /> Dashboard
          </NavLink>
          <NavLink to='/admin/products' end className={linkClass} onClick={close}>
            <Smartphone size={18} strokeWidth={1.5} /> Products
          </NavLink>
          <NavLink to='/admin/orders' className={linkClass} onClick={close}>
            <ClipboardList size={18} strokeWidth={1.5} /> Orders
            {toVerify > 0 && <span className='adm-count'>{toVerify}</span>}
          </NavLink>
          <Link to='/admin/products/new' className='adm-link' onClick={close}>
            <Plus size={18} strokeWidth={1.5} /> Add phone
          </Link>
        </nav>

        <div className='adm-sidebar__foot'>
          {user && <p className='small muted adm-email'>{user.email}</p>}
          <Link to='/' className='adm-link' onClick={close}><Store size={18} strokeWidth={1.5} /> View store</Link>
          <button type='button' className='adm-link' onClick={handleLogout}>
            <LogOut size={18} strokeWidth={1.5} /> Log out
          </button>
        </div>
      </aside>

      <main className='adm-main'>
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout