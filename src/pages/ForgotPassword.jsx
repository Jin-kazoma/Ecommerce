import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MailCheck } from 'lucide-react'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      
      if (response.ok) {
        setSent(true)
      } else {
        setError('Something went wrong. Please try again.')
      }
    } catch (err) {
      setError('Connection error. Is the server running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='auth-page'>
      <div className='auth-card'>
        <Link to='/' className='auth-logo'>MOBOSEN</Link>

        {sent ? (
          <>
            <div className='auth-heading'>
              <MailCheck size={32} strokeWidth={1.5} />
              <h2>Check your email</h2>
              <p className='muted small'>
                If an account exists for <strong>{email}</strong>, we sent a link to reset your password.
                The link expires in 30 minutes.
              </p>
            </div>

            {/* Only visible while developing, so you can open the next screen without email
            {import.meta.env.DEV && (
              <p className='small muted auth-switch'>
                Demo only: <Link to='/reset-password?token=demo' className='accent-link'>open the reset link</Link>
              </p>
            )} */}

            <p className='small muted auth-switch'>
              Wrong email? <button type='button' className='accent-link link-btn' onClick={() => setSent(false)}>Try again</button>
            </p>
            <p className='small muted auth-switch'>
              <Link to='/login' className='accent-link'>Back to sign in</Link>
            </p>
          </>
        ) : (
          <>
            <div className='auth-heading'>
              <p className='label'>Account</p>
              <h2>Forgot your password?</h2>
              <p className='muted small'>
                Enter the email you used to sign up and we will send you a link to reset it.
              </p>
            </div>

            <form className='auth-form' onSubmit={handleSubmit} noValidate>
              <div className='field'>
                <label htmlFor='email'>Email</label>
                <input
                  id='email'
                  type='email'
                  autoComplete='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder='you@example.com'
                />
              </div>

              {error && <p className='form-error' role='alert'>{error}</p>}

              <button type='submit' className='btn btn-primary auth-submit' disabled={loading}>
                {loading ? 'Sending…' : 'Send reset link'}
              </button>
            </form>

            <p className='small muted auth-switch'>
              Remembered it? <Link to='/login' className='accent-link'>Back to sign in</Link>
            </p>
          </>
        )}
      </div>
    </div>
  )
}

export default ForgotPassword