import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className='footer'>
      <div className='footer-columns'>
        <div className='footer-brand'>
          <p className='logo'>Mobosen</p>
          <p className='muted'>
            Thoughtfully chosen smartphones.<br />
            A little less noise. A lot more possibility.
          </p>
          <p className='small muted'>Questions? mobosen@gmail.com</p>
        </div>

        <div className='footer-group'>
          <p className='label'>Explore</p>
          <Link to='/shop'>Shop all phones</Link>
          <Link to='/shop?brand=Xiaomi'>Xiaomi &amp; Redmi</Link>
          <Link to='/shop?brand=Poco'>iQOO &amp; Realme</Link>
        </div>

        <div className='footer-group'>
          <p className='label'>Support</p>
          <Link to='/about#china-rom'>China ROM guide</Link>
          <Link to='/shop'>Shipping &amp; payment</Link>
          <Link to='/shop'>Warranty &amp; returns</Link>
        </div>

        <div className='footer-group'>
          <p className='label'>Information</p>
          <Link to='/login'>Sign in</Link>
          <Link to='/about'>About us</Link>
          <Link to='/shop'>Privacy policy</Link>
          <Link to='/shop'>Terms of service</Link>
        </div>
      </div>

      <div className='divider' />

      <div className='footer-legal small muted'>
        <p>© 2026 Mobosen. All rights reserved.</p>
        <p>Prices in PHP · Delivery calculated at checkout
           <Link to='/admin/login' className='footer-admin'>Admin</Link>
        </p>
      </div>
    </footer>
  )
}

export default Footer