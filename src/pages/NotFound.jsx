import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

function NotFound() {
  return (
    <section className='ord-page ord-notfound'>
      <p className='label'>Error 404</p>
      <h2>This page doesn’t exist.</h2>
      <p className='muted'>The link may be broken, or the page may have been moved.</p>
      <div className='ord-notfound__actions'>
        <Link to='/' className='btn btn-primary'>Back to home <ArrowRight size={20} strokeWidth={1.5} /></Link>
        <Link to='/shop' className='btn'>Browse phones</Link>
      </div>
    </section>
  )
}

export default NotFound