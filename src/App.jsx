import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import CartDrawer from './components/layout/CartDrawer'
import './App.css'

import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'
import Brands from './pages/Brands'
import About from './pages/About'
import Login from './pages/Login'
import Register from './pages/Register'

import AdminProducts from './pages/admin/AdminProducts'
import AdminProductForm from './pages/admin/AdminProductForm'

import RequireAuth from './components/RequireAuth'
import MyOrders from './pages/MyOrders'
import NotFound from './pages/NotFound'
import AdminOrders from './pages/admin/AdminOrders'

import AdminLayout from './components/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'

import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'


// Pages that show no navbar or footer
const simplePages = ['/checkout', '/order-confirmation', '/login', '/register', '/admin/login', '/forgot-password', '/reset-password']

function App() {
  const { pathname } = useLocation()
  const isSimplePage = pathname.startsWith('/admin') || simplePages.includes(pathname)

  return (
    <>
      {!isSimplePage && <Navbar />}

      <Routes>
        {/* Store */}
        <Route path='/' element={<Home />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/product/:id' element={<ProductDetail />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/order-confirmation' element={<OrderConfirmation />} />
        <Route path='/brands' element={<Brands />} />
        <Route path='/about' element={<About />} />

        {/* Accounts */}
        <Route path='/login' element={<Login role='customer' />} />
        <Route path='/register' element={<Register />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />
        <Route path='/reset-password' element={<ResetPassword />} />
        <Route path='/admin/login' element={<Login role='admin' />} />
        <Route path='/my-orders' element={<RequireAuth><MyOrders /></RequireAuth>} />

        {/* Admin: one layout (sidebar) for all admin pages, admin only */}
        <Route element={<RequireAuth role='ADMIN'><AdminLayout /></RequireAuth>}>
          <Route path='/admin' element={<AdminDashboard />} />
          <Route path='/admin/products' element={<AdminProducts />} />
          <Route path='/admin/products/new' element={<AdminProductForm />} />
          <Route path='/admin/products/:id/edit' element={<AdminProductForm />} />
          <Route path='/admin/orders' element={<AdminOrders />} />
        </Route>

        {/* Must be last */}
        <Route path='*' element={<NotFound />} />
      </Routes>

      {!isSimplePage && <CartDrawer />}
      {!isSimplePage && <Footer />}
    </>
  )
}

export default App