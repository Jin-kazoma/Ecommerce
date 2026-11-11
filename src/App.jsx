// import { Routes, Route, Link } from 'react-router-dom'
// import './App.css'

// import Home from './pages/Home'
// import Shop from './pages/Shop'
// import ProductDetail from './pages/ProductDetail'
// import Checkout from './pages/Checkout'
// import OrderConfirmation from './pages/OrderConfirmation'
// import NotFound from './pages/NotFound'
// import CartDrawer from './components/layout/CartDrawer'
// import { useCart } from './context/CartContext'

// function App() {
//   const { itemCount, setIsOpen } = useCart()

//   return (
//     <div className='app'>
//       <header className='navbar'>
//         <Link to='/'><h1>Mobosen</h1></Link>
//         <nav>
//           <Link to='/shop'>Shop</Link>
//           {/* <link to=''>Brands</link> */}
//           <button className='cart-btn' onClick={() => setIsOpen(true)}>
//             Cart ({itemCount})
//           </button>
//         </nav>
//       </header>

//       <main className='container'>
//         <Routes>
//           <Route path='/' element={<Home />} />
//           <Route path='/shop' element={<Shop />} />
//           <Route path='/product/:id' element={<ProductDetail />} />
//           <Route path='/checkout' element={<Checkout />} />
//           <Route path='/order-confirmation' element={<OrderConfirmation />} />
//           <Route path='*' element={<NotFound />} />
//         </Routes>
//       </main>

//       <CartDrawer />

//       <footer className='site-footer'>
//         Mobosen. Thoughtfully chosen smartphones. A little less noise. A lot more possibility.
//       </footer>
//     </div>
//   )
// }

// export default App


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
import NotFound from './pages/NotFound'

import AdminProducts from './pages/admin/AdminProducts'
import AdminProductForm from './pages/admin/AdminProductForm'


// Pages that show no navbar or footer
const simplePages = ['/checkout', '/order-confirmation', '/login', '/register', '/admin/login']

function App() {
  const { pathname } = useLocation()
  const isSimplePage = pathname.startsWith('/admin') || simplePages.includes(pathname)
  // const isSimplePage = simplePages.includes(pathname)

  return (
    <>
      {!isSimplePage && <Navbar />}

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/product/:id' element={<ProductDetail />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/order-confirmation' element={<OrderConfirmation />} />
        <Route path='/brands' element={<Brands />} />
        <Route path='/about' element={<About />} />
        <Route path='/login' element={<Login role='customer' />} />
        <Route path='/register' element={<Register />} />
        <Route path='/admin/login' element={<Login role='admin' />} />
        <Route path='*' element={<NotFound />} />
        <Route path='/admin' element={<AdminProducts />} />
        <Route path='/admin/products/new' element={<AdminProductForm />} />
        <Route path='/admin/products/:id/edit' element={<AdminProductForm />} />
      </Routes>

      {!isSimplePage && <CartDrawer />}
      {!isSimplePage && <Footer />}
    </>
  )
}

export default App